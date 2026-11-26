"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ApiClientError, fetchModules } from "@/lib/api";
import { PlatformModule } from "@/types/api";
import { Footer } from "./Footer";
import { FreeReportCapture } from "./FreeReportCapture";
import { HeroSection } from "./HeroSection";
import { ModuleShowcase } from "./ModuleShowcase";
import { Navbar } from "./Navbar";
import { RecognitionSection } from "./RecognitionSection";
import { TestimonialsStrip } from "./TestimonialsStrip";

export function BlueHelmLandingClient() {
  const [modules, setModules] = useState<PlatformModule[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>("dark-web-monitoring");
  const [loadingModules, setLoadingModules] = useState<boolean>(true);
  const [modulesError, setModulesError] = useState<string | null>(null);

  const domainInputRef = useRef<HTMLInputElement | null>(null);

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

  const scrollToAndFocusReportForm = useCallback(() => {
    const section = document.getElementById("free-report");
    section?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      domainInputRef.current?.focus();
    }, 150);
  }, []);

  const jumpToModule = useCallback((slug: string) => {
    setActiveSlug(slug);
    const section = document.getElementById("modules");
    section?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] bg-radar-grid text-slate-100">
      <Navbar
        onRequestDemo={scrollToAndFocusReportForm}
        onSelectSupplyChain={() => jumpToModule("supply-chain-intelligence")}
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
        <RecognitionSection />
        <TestimonialsStrip />
      </main>

      <Footer onSelectModule={jumpToModule} />
    </div>
  );
}
