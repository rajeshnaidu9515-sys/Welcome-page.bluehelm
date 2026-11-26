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
