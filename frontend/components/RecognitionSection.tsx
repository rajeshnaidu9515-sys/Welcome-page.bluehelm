import React from "react";
import { RECOGNITION_CONFIG } from "@/config/recognition";
import { AwardRibbonIcon, StarOutlineIcon } from "./Icons";

export function RecognitionSection() {
  const { heading, subtitle, ratingBlock, badges } = RECOGNITION_CONFIG;

  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="border-b border-slate-800/70 bg-[#050A19]/90 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
            Industry Validation
          </p>
          <h2
            id="recognition-heading"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Placeholder Rating Block (TODO configured) */}
          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-cyan-500/35 bg-slate-900/55 p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  User Rating Slot
                </span>
                <span className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  TODO Placeholder
                </span>
              </div>

              <div className="mt-5 flex items-center gap-1.5 text-teal-300">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarOutlineIcon key={star} className="h-5 w-5" />
                ))}
              </div>

              <p className="mt-4 font-display text-2xl font-bold text-white">
                {ratingBlock.scorePlaceholder}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {ratingBlock.scaleLabel}
              </p>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">
                {ratingBlock.sourceName}
              </p>
              <p className="mt-0.5">{ratingBlock.reviewCountPlaceholder}</p>
            </div>
          </div>

          {/* Placeholder Badge Row (TODO configured) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="flex items-start gap-4 rounded-2xl border border-dashed border-slate-700/90 bg-slate-900/45 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-300">
                  <AwardRibbonIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {badge.category}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-semibold text-white">
                    {badge.label}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Configure verified badge details in{" "}
                    <code className="font-mono text-cyan-300">
                      config/recognition.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
