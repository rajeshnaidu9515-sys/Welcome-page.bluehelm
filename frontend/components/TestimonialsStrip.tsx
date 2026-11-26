import React from "react";
import { TESTIMONIALS_CONFIG } from "@/config/testimonials";

export function TestimonialsStrip() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Security Teams
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Built for Modern Threat Intelligence Workflows
            </h2>
          </div>
          <span className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 font-mono text-[11px] text-slate-300">
            {TESTIMONIALS_CONFIG.sampleNotice}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {TESTIMONIALS_CONFIG.items.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 transition-colors hover:border-teal-400/35"
            >
              <p className="text-sm leading-relaxed text-slate-200">
                {item.quote}
              </p>
              <footer className="mt-6 border-t border-slate-800/80 pt-4">
                <p className="font-display text-sm font-semibold text-white">
                  {item.authorPlaceholder}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {item.rolePlaceholder} &bull; {item.organizationPlaceholder}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
