import { NextResponse } from "next/server";
import { clearSessionCookie, getSessionToken } from "./session";

const API_BASE_URL =
  process.env.DOCTOR_WEB_API_BASE_URL ?? "http://localhost:3001/api";

export async function proxyAuthenticatedJson(request: Request, path: string) {
  const token = await getSessionToken();
  if (!token) {
    const response = NextResponse.json({ message: "请先登录" }, { status: 401 });
    clearSessionCookie(response);
    return response;
  }

  const requestBody =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.text();

  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) {
    headers.set("Content-Type", contentType);
  }
  headers.set("Authorization", `Bearer ${token}`);

  const upstream = await fetch(`${API_BASE_URL}${path}`, {
    method: request.method,
    headers,
    body: requestBody,
    cache: "no-store",
  });

  const responseText = await upstream.text();
  const response = new NextResponse(responseText, {
    status: upstream.status,
  });
  const upstreamContentType = upstream.headers.get("content-type");
  if (upstreamContentType) {
    response.headers.set("content-type", upstreamContentType);
  }

  if (upstream.status === 401) {
    clearSessionCookie(response);
  }

  return response;
}
