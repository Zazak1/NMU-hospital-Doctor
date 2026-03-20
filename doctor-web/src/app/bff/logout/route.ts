import { NextResponse } from "next/server";
import { clearSessionCookie, getSessionToken } from "@/lib/session";

const API_BASE_URL =
  process.env.DOCTOR_WEB_API_BASE_URL ?? "http://localhost:3001/api";

export async function POST() {
  const token = await getSessionToken();

  if (token) {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }).catch(() => null);
  }

  const response = NextResponse.json({ success: true });
  clearSessionCookie(response);
  return response;
}
