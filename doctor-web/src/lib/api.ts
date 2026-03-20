import "server-only";

import type { DashboardSnapshot } from "@hospital/contracts";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME } from "./session";

const API_BASE_URL =
  process.env.DOCTOR_WEB_API_BASE_URL ?? "http://localhost:3001/api";

export type PatientDetail = {
  patient: DashboardSnapshot["patients"][number];
  careGroup?: DashboardSnapshot["careGroups"][number];
  familyMembers: Array<{ id: string; name: string; relationship: string }>;
  medicationPlans: DashboardSnapshot["medicationPlans"];
  followUps: DashboardSnapshot["followUps"];
  doseTasks: DashboardSnapshot["doseTasks"];
};

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

async function getRequiredAccessToken() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    redirect("/login");
  }

  return token;
}

async function parseErrorMessage(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const payload = (await response.json().catch(() => null)) as
      | { message?: string | string[] }
      | null;
    const message = payload?.message;
    if (Array.isArray(message)) {
      return message.join("，");
    }
    if (message) {
      return message;
    }
  }

  const text = await response.text().catch(() => "");
  return text || "服务暂时不可用，请稍后重试。";
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await getRequiredAccessToken();
  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  if (response.status === 401) {
    redirect("/login?reason=expired");
  }

  if (!response.ok) {
    throw new ApiRequestError(
      await parseErrorMessage(response),
      response.status,
    );
  }

  return (await response.json()) as T;
}

export function fetchDashboard() {
  return apiFetch<DashboardSnapshot>("/dashboard");
}

export function fetchPatientDetail(patientId: string) {
  return apiFetch<PatientDetail>(`/patients/${patientId}`);
}
