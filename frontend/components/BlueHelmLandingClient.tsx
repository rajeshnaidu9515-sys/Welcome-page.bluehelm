"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ApiClientError, fetchModules, fetchUserProfile } from "@/lib/api";
import { PlatformModule, UserProfile } from "@/types/api";
import { PricingPlan } from "@/config/pricing";
import { Footer } from "./Footer";
import { FreeReportCapture } from "./FreeReportCapture";
import { HeroSection } from "./HeroSection";
import { LoginModal } from "./LoginModal";
import { ModuleShowcase } from "./ModuleShowcase";
import { Navbar } from "./Navbar";
import { PlanSelectionModal } from "./PlanSelectionModal";
import { PricingSection } from "./PricingSection";
import { ProtectedDashboardModal } from "./ProtectedDashboardModal";
import { RecognitionSection } from "./RecognitionSection";
import { TestimonialsStrip } from "./TestimonialsStrip";

export function BlueHelmLandingClient() {
  const [modules, setModules] = useState<PlatformModule[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>("dark-web-monitoring");
  const [loadingModules, setLoadingModules] = useState<boolean>(true);
  const [modulesError, setModulesError] = useState<string | null>(null);

  // Authentication state
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [dashboardModalOpen, setDashboardModalOpen] = useState(false);

  // Pricing selection state
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [planModalOpen, setPlanModalOpen] = useState(false);

  const domainInputRef = useRef<HTMLInputElement | null>(null);

  // Restore stored session token on mount if present
  useEffect(() => {
    try {
      const storedToken = window.localStorage.getItem("bluehelm_token");
      if (storedToken) {
        setAuthToken(storedToken);
        fetchUserProfile(storedToken)
          .then((profile) => setCurrentUser(profile))
          .catch(() => {
            window.localStorage.removeItem("bluehelm_token");
            setAuthToken(null);
            setCurrentUser(null);
          });
      }
    } catch {
      // localStorage may be disabled in some sandboxes
    }
  }, []);

  const handleLoginSuccess = useCallback((token: string, user: UserProfile) => {
    setAuthToken(token);
    setCurrentUser(user);
    try {
      window.localStorage.setItem("bluehelm_token", token);
    } catch {}
    setDashboardModalOpen(true);
  }, []);

  const handleLogout = useCallback(() => {
    setAuthToken(null);
    setCurrentUser(null);
    try {
      window.localStorage.removeItem("bluehelm_token");
    } catch {}
    setDashboardModalOpen(false);
  }, []);

  const scrollToAndFocusReportForm = useCallback(() => {
    const section = document.getElementById("free-report");
    section?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      domainInputRef.current?.focus();
    }, 150);
  }, []);

  const loadModules = useCallback(async () => {
    setLoadingModules(true);
    setModulesError(null);
    try {
      const data = await fetchModules();
      setModules(data.modules);
      const defaultModule =
        data.modules.find((m) => m.is_default) ?? data.modules[0];
      if (defaultModule) {
        setActiveSlug((prev) =>
          data.modules.some((m) => m.slug === prev) ? prev : defaultModule.slug
        );
      }
    } catch (err) {
      if (err instanceof ApiClientError) {
        setModulesError(err.message);
      } else {
        setModulesError(
          "Could not reach GET /api/modules. Ensure the FastAPI server is running on port 8000."
        );
      }
    } finally {
      setLoadingModules(false);
    }
  }, []);

  useEffect(() => {
    void loadModules();
  }, [loadModules]);

  const handleSelectPlan = useCallback((plan: PricingPlan, cycle: "monthly" | "annual") => {
    if (plan.ctaType === "contact") {
      scrollToAndFocusReportForm();
    } else {
      setSelectedPlan(plan);
      setBillingCycle(cycle);
      setPlanModalOpen(true);
    }
  }, [scrollToAndFocusReportForm]);

  const jumpToModule = useCallback((slug: string) => {
    setActiveSlug(slug);
    const section = document.getElementById("modules");
    section?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] bg-radar-grid text-slate-100">
      <Navbar
        onRequestDemo={scrollToAndFocusReportForm}
        onLoginClick={() => setLoginModalOpen(true)}
        currentUser={currentUser}
        onOpenDashboard={() => setDashboardModalOpen(true)}
      />

      <main>
        <HeroSection onFocusReportForm={scrollToAndFocusReportForm} />
        <FreeReportCapture domainInputRef={domainInputRef} />
        <ModuleShowcase
          modules={modules}
          activeSlug={activeSlug}
          onSelectSlug={setActiveSlug}
          loading={loadingModules}
          error={modulesError}
          onRetry={() => void loadModules()}
        />
        <PricingSection
          onSelectPlan={handleSelectPlan}
          onRequestCustom={scrollToAndFocusReportForm}
        />
        <RecognitionSection />
        <TestimonialsStrip />
      </main>

      <Footer onSelectModule={jumpToModule} />

      {/* Login Modal */}
      {loginModalOpen && (
        <LoginModal
          isOpen={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Protected Dashboard Modal */}
      {dashboardModalOpen && (
        <ProtectedDashboardModal
          token={authToken}
          user={currentUser}
          onLogout={handleLogout}
          onClose={() => setDashboardModalOpen(false)}
        />
      )}

      {/* Pricing Plan Selection Modal */}
      {planModalOpen && (
        <PlanSelectionModal
          plan={selectedPlan}
          billingCycle={billingCycle}
          onClose={() => setPlanModalOpen(false)}
          onRequestDemo={scrollToAndFocusReportForm}
        />
      )}
    </div>
  );
}
