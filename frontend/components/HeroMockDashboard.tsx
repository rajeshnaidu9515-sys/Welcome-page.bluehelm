import React from "react";
import { FeatureIcon } from "./Icons";

const PREVIEW_EVENTS = [
  {
    id: "evt-1",
    source: "Dark Web Monitoring",
    title: "Combolist credential match flagged",
    detail: "Correlated against corporate SSO boundary",
    severity: "Critical",
  },
  {
    id: "evt-2",
    source: "Scout EASM",
    title: "Unindexed staging subdomain discovered",
    detail: "Mapped to external attack surface inventory",
    severity: "Elevated",
  },
  {
    id: "evt-3",
    source: "Core SIEM",
    title: "Automated session-revocation rule triggered",
    detail: "Matched infostealer cookie telemetry",
    severity: "Contained",
  },
] as const;

export function HeroMockDashboard() {
  return (
    <div
      className="relative mx-auto w-full max-w-[560px]"
      aria-label="Mock BlueHelm console interface preview"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-teal-500/20 via-cyan-500/10 to-slate-900/0 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#070E1F]/95 p-4 shadow-teal-glow sm:p-5">
        {/* Window chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal-400" />
            <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">
              BlueHelm Console Preview
            </span>
          </div>
          <span className="rounded-md border border-teal-500/35 bg-teal-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-teal-300">
            Scout EASM + Core SIEM
          </span>
        </div>

        {/* Summary telemetry tiles */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
            <div className="flex items-center justify-between text-cyan-300">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Dark Web
              </span>
              <FeatureIcon name="key" className="h-3.5 w-3.5" />
            </div>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Credential Watch
            </p>
            <p className="mt-0.5 text-[11px] text-teal-300">Active feed</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
            <div className="flex items-center justify-between text-teal-300">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Scout EASM
              </span>
              <FeatureIcon name="radar" className="h-3.5 w-3.5" />
            </div>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Surface Map
            </p>
            <p className="mt-0.5 text-[11px] text-cyan-300">Synced</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
            <div className="flex items-center justify-between text-cyan-300">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Core SIEM
              </span>
              <FeatureIcon name="activity" className="h-3.5 w-3.5" />
            </div>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Event Stream
            </p>
            <p className="mt-0.5 text-[11px] text-teal-300">Correlating</p>
          </div>
        </div>

        {/* Simulated dark web signal feed */}
        <div className="mt-4 space-y-2.5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Illustrative Signal Pipeline
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              Sample UI State
            </span>
          </div>

          {PREVIEW_EVENTS.map((evt) => (
            <div
              key={evt.id}
              className="flex items-start justify-between gap-3 rounded-lg border border-slate-800/80 bg-[#0A1328] p-3"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                  {evt.source}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-100">
                  {evt.title}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">{evt.detail}</p>
              </div>
              <span
                className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${
                  evt.severity === "Critical"
                    ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                    : evt.severity === "Elevated"
                      ? "border-teal-400/40 bg-teal-500/15 text-teal-200"
                      : "border-slate-700 bg-slate-900 text-slate-300"
                }`}
              >
                {evt.severity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
