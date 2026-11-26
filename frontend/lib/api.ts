import {
  HealthResponse,
  ModulesListResponse,
  NewsletterPayload,
  NewsletterResponse,
  ReportRequestPayload,
  ReportRequestResponse,
} from "@/types/api";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://localhost:8000";

export class ApiClientError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
  }
}

async function requestJson<T>(
  path: string,
  init?: RequestInit,
  timeoutMs = 6000
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(init?.headers ?? {}),
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      let message = `Request failed (${response.status})`;
      try {
        const body = (await response.json()) as {
          detail?: string | Array<{ msg?: string }>;
        };
        if (typeof body.detail === "string") {
          message = body.detail;
        } else if (Array.isArray(body.detail) && body.detail[0]?.msg) {
          message = body.detail[0].msg;
        }
      } catch {
        // Keep generic message if response body is not JSON
      }
      throw new ApiClientError(message, response.status);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export function fetchHealth(): Promise<HealthResponse> {
  return requestJson<HealthResponse>("/api/health", { cache: "no-store" });
}

export function fetchModules(): Promise<ModulesListResponse> {
  return requestJson<ModulesListResponse>("/api/modules", { cache: "no-store" });
}

export function submitReportRequest(
  payload: ReportRequestPayload
): Promise<ReportRequestResponse> {
  return requestJson<ReportRequestResponse>("/api/report-requests", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function subscribeNewsletter(
  payload: NewsletterPayload
): Promise<NewsletterResponse> {
  return requestJson<NewsletterResponse>("/api/newsletter", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function loginUser(
  payload: import("@/types/api").LoginPayload
): Promise<import("@/types/api").LoginResponse> {
  return requestJson<import("@/types/api").LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchUserProfile(
  token: string
): Promise<import("@/types/api").UserProfile> {
  return requestJson<import("@/types/api").UserProfile>("/api/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}

export function fetchDashboardSummary(
  token: string
): Promise<import("@/types/api").DashboardSummaryResponse> {
  return requestJson<import("@/types/api").DashboardSummaryResponse>(
    "/api/dashboard/summary",
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }
  );
}
