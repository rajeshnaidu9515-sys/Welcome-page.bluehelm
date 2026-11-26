export interface ModuleFeature {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon_name: string;
  display_order: number;
}

export interface PlatformModule {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  display_order: number;
  is_default: boolean;
  features: ModuleFeature[];
}

export interface ModulesListResponse {
  modules: PlatformModule[];
}

export interface HealthResponse {
  status: "ok";
  service: string;
  version: string;
  database: "ok";
}

export interface ReportRequestPayload {
  email: string;
  domain: string;
}

export interface ReportRequestResponse {
  id: string;
  domain: string;
  status: "recorded";
  created_at: string;
}

export interface NewsletterPayload {
  email: string;
}

export interface NewsletterResponse {
  id: string;
  status: "subscribed";
  created_at: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: "bearer";
  user: UserProfile;
}

export interface DashboardSummaryResponse {
  viewer: {
    sub: string;
    role: string;
  };
  metrics: {
    report_requests_total: number;
    newsletter_subscribers_total: number;
  };
}
