"use client";

import React, { useState } from "react";
import { PRICING_PLANS, PricingPlan } from "@/config/pricing";
import { FeatureIcon } from "./Icons";

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan, billingCycle: "monthly" | "annual") => void;
  onRequestCustom: () => void;
}

export function PricingSection({ onSelectPlan, onRequestCustom }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative border-b border-slate-800/70 bg-[#040816]/95 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
            Transparent Pricing
          </p>
          <h2
            id="pricing-heading"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Predictable Security Intelligence Plans
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Choose the right coverage for your external perimeter, dark web monitoring, and SIEM correlation.
          </p>

          {/* Billing cycle toggle */}
          <div className="mt-8 inline-flex items-center rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                billingCycle === "monthly"
                  ? "bg-teal-500 text-slate-950 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                billingCycle === "annual"
                  ? "bg-teal-500 text-slate-950 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Annual billing <span className="ml-1 text-[10px] text-teal-900 sm:inline">(Save ~20%)</span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price = billingCycle === "annual" ? plan.annualPricePerMonth : plan.monthlyPrice;
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1 ${
                  isPopular
                    ? "border-teal-400/60 bg-gradient-to-b from-[#08152B] to-[#060D1E] shadow-teal-glow"
                    : "border-slate-800/90 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-teal-400/40 bg-teal-500 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="font-display text-lg font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{plan.description}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-400">/ month</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {billingCycle === "annual" ? "Billed annually" : "Billed monthly"}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-slate-800/80 pt-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <FeatureIcon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan, billingCycle)}
                    className={`w-full rounded-xl py-3 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                      isPopular
                        ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400"
                        : "border border-slate-700 bg-slate-800/90 text-white hover:bg-slate-700"
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center text-xs text-slate-400">
          Need custom deployment, on-premises log shipping, or dedicated SLA guarantees?{" "}
          <button
            type="button"
            onClick={onRequestCustom}
            className="font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
          >
            Contact our Architecture Engineering Team
          </button>
        </div>
      </div>
    </section>
  );
}
