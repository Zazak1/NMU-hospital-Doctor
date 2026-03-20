import { proxyAuthenticatedJson } from "@/lib/bff";

export async function POST(request: Request) {
  return proxyAuthenticatedJson(request, "/medication-plans");
}
