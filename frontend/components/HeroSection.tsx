import React from "react";
import { ArrowRightIcon, FeatureIcon } from "./Icons";
import { HeroMockDashboard } from "./HeroMockDashboard";

interface HeroSectionProps {
  onFocusReportForm: () => void;
}

export function HeroSection({ onFocusReportForm }: HeroSectionProps) {
  return (
    <section
      id="platform"
      className="relative overflow-hidden border-b border-slate-800/70 py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1 text-xs font-medium text-teal-300">
            <FeatureIcon name="radar" className="h-3.5 w-3.5" />
            <span>Dark Web Monitoring • Scout EASM • Core SIEM</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.3rem] lg:leading-[1.1]">
            Spot Dark Web Threats{" "}
            <span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Before Attackers Strike
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            BlueHelm unifies dark web intelligence, external attack surface
            visibility, and SIEM correlation so security teams stop credential
            abuse and data leaks early.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onFocusReportForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:from-teal-400 hover:to-cyan-400 hover:shadow-teal-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712]"
            >
              Start for Free
              <ArrowRightIcon className="h-4 w-4" />
            </button>

            <a
              href="#free-report"
              onClick={onFocusReportForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712]"
            >
              Get Free Dark Web Report
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroMockDashboard />
        </div>
      </div>
    </section>
  );
}
