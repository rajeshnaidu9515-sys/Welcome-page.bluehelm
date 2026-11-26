"use client";

import React from "react";
import { PlatformModule } from "@/types/api";
import { FeatureIcon } from "./Icons";

interface ModuleShowcaseProps {
  modules: PlatformModule[];
  activeSlug: string;
  onSelectSlug: (slug: string) => void;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function ModuleShowcase({
  modules,
  activeSlug,
  onSelectSlug,
  loading,
  error,
  onRetry,
}: ModuleShowcaseProps) {
  const activeModule =
    modules.find((mod) => mod.slug === activeSlug) ?? modules[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    if (modules.length === 0) return;
    let nextIndex = currentIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % modules.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + modules.length) % modules.length;
    } else {
      return;
    }
    event.preventDefault();
    const target = modules[nextIndex];
    if (target) {
      onSelectSlug(target.slug);
    }
  };

  return (
    <section
      id="modules"
      aria-labelledby="modules-heading"
      className="relative border-b border-slate-800/70 py-20 sm:py-24"
    >
      {/* Anchor target for direct navigation to Supply Chain Intelligence */}
      <span id="supply-chain" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Platform Modules
          </p>
          <h2
            id="modules-heading"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Unified Dark Web &amp; External Threat Intelligence
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Switch between BlueHelm modules to explore Dark Web Monitoring,
            Autonomous Exposure Management, Brand Protection, and Supply Chain
            Intelligence.
          </p>
        </div>

        {loading ? (
          <div
            className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12"
            aria-busy="true"
            aria-label="Loading platform modules"
          >
            <div className="space-y-3 lg:col-span-4">
              {[1, 2, 3, 4].map((slot) => (
                <div
                  key={slot}
                  className="h-16 animate-pulse rounded-xl border border-slate-800 bg-slate-900/50"
                />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((slot) => (
                <div
                  key={slot}
                  className="h-44 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/40"
                />
              ))}
            </div>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="mt-10 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 text-sm text-amber-100"
          >
            <p className="font-semibold">Unable to load module catalog</p>
            <p className="mt-1 text-amber-200/90">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 rounded-lg border border-amber-400/40 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Retry Loading Modules
            </button>
          </div>
        ) : activeModule ? (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left-side vertical tab list */}
            <div
              role="tablist"
              aria-label="BlueHelm security modules"
              aria-orientation="vertical"
              className="flex flex-col gap-2.5 lg:col-span-4"
            >
              {modules.map((mod, idx) => {
                const isSelected = mod.slug === activeModule.slug;
                return (
                  <button
                    key={mod.slug}
                    id={`tab-${mod.slug}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${mod.slug}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => onSelectSlug(mod.slug)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`group rounded-xl border px-4 py-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isSelected
                        ? "border-teal-400/60 bg-gradient-to-r from-teal-500/15 via-cyan-500/10 to-slate-900/80 shadow-teal-glow"
                        : "border-slate-800/90 bg-slate-900/45 hover:border-slate-700 hover:bg-slate-900/75"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-sm font-semibold sm:text-base ${
                          isSelected
                            ? "text-white"
                            : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {mod.name}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                          isSelected
                            ? "bg-teal-400/20 text-teal-200"
                            : "bg-slate-800/80 text-slate-400"
                        }`}
                      >
                        {mod.features.length}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {mod.tagline}
                    </p>
                  </button>
                );
              })}

              {/* Quick direct switch callout for Supply Chain Intelligence */}
              <div className="mt-2 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                  Integrated Supply Chain View
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Monitor third-party vendor exposures and global attack trends
                  directly inside the Supply Chain Intelligence tab.
                </p>
              </div>
            </div>

            {/* Right-side feature card grid */}
            <div
              id={`panel-${activeModule.slug}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeModule.slug}`}
              key={activeModule.slug}
              className="animate-tab-panel lg:col-span-8"
            >
              <div className="mb-6 rounded-2xl border border-slate-800/90 bg-[#080F22]/90 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white">
                    {activeModule.name}
                  </h3>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300">
                    {activeModule.features.length} capabilities
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeModule.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {activeModule.features.map((feature) => (
                  <article
                    key={feature.slug}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/55 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-teal-400/45 hover:bg-slate-900/85 hover:shadow-teal-glow"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-300 transition-colors group-hover:border-cyan-400/50 group-hover:text-cyan-200">
                        <FeatureIcon name={feature.icon_name} className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 font-display text-base font-semibold text-white">
                        {feature.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {feature.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
