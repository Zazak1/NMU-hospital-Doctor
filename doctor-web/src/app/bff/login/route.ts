import type { AuthSession } from "@hospital/contracts";
import { NextResponse } from "next/server";
import { applySessionCookie } from "@/lib/session";

const API_BASE_URL =
  process.env.DOCTOR_WEB_API_BASE_URL ?? "http://localhost:3001/api";

function messageFromPayload(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return "登录失败，请检查账号和密码。";
  }

  const message = (payload as { message?: string | string[] }).message;
  if (Array.isArray(message)) {
    return message.join("，");
  }

  return message ?? "登录失败，请检查账号和密码。";
}

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as
    | { username?: string; password?: string }
    | null;
  const username = payload?.username?.trim();
  const password = payload?.password;

  if (!username || !password) {
    return NextResponse.json(
      { message: "请输入用户名和密码。" },
      { status: 400 },
    );
  }

  const upstream = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
    }),
    cache: "no-store",
  });

  const sessionPayload = (await upstream.json().catch(() => null)) as
    | AuthSession
    | { message?: string | string[] }
    | null;

  if (!upstream.ok || !sessionPayload || !("accessToken" in sessionPayload)) {
    return NextResponse.json(
      { message: messageFromPayload(sessionPayload) },
      { status: upstream.status || 500 },
    );
  }

  const response = NextResponse.json({
    user: sessionPayload.user,
  });
  applySessionCookie(response, sessionPayload.accessToken);
  return response;
}
