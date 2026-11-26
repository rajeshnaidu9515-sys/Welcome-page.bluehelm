"use client";

import React, { useState } from "react";
import { PricingPlan } from "@/config/pricing";
import { CloseIcon, FeatureIcon } from "./Icons";

interface PlanSelectionModalProps {
  plan: PricingPlan | null;
  billingCycle: "monthly" | "annual";
  onClose: () => void;
  onRequestDemo?: () => void;
}

export function PlanSelectionModal({
  plan,
  billingCycle,
  onClose,
}: PlanSelectionModalProps) {
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setEmail("");
    setOrg("");
    onClose();
  };

  if (!plan) return null;

  const price = billingCycle === "annual" ? plan.annualPricePerMonth : plan.monthlyPrice;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-800 bg-[#070D1F] p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-teal-400">
              BlueHelm // Plan Intake
            </p>
            <h2 id="plan-modal-title" className="mt-1 font-display text-xl font-bold text-white">
              {plan.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:border-slate-700 hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-teal-500/30 bg-teal-500/10 p-4">
              <FeatureIcon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
              <div>
                <p className="text-sm font-semibold text-teal-200">
                  Plan Setup Registered
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Our security architecture team will provision your {plan.name} onboarding environment for{" "}
                  <strong className="text-white">{email}</strong>.
                </p>
                <div className="mt-3 rounded border border-slate-700 bg-slate-900/80 p-2 text-[11px] text-slate-400">
                  Notice: Payment gateway integration is currently in enterprise rollout. No payment has been charged.
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-400"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="mt-5 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400">Selected Rate</span>
                <span className="font-display text-2xl font-bold text-white">
                  ${price} <span className="text-xs font-normal text-slate-400">/ mo</span>
                </span>
              </div>
              <p className="mt-1 text-[11px] text-teal-400">
                {billingCycle === "annual" ? "Annual subscription (Save ~20%)" : "Monthly subscription"}
              </p>
            </div>

            <div>
              <label htmlFor="plan-email" className="block text-xs font-medium text-slate-300">
                Work Email
              </label>
              <input
                id="plan-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="security@your-company.com"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="plan-org" className="block text-xs font-medium text-slate-300">
                Organization / Company
              </label>
              <input
                id="plan-org"
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Acme Security Corp"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-3 text-[11px] text-slate-400">
              Payment functionality notice: Production credit-card processor is in private beta. Submitting this form reserves your pricing tier without charging a card.
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:from-teal-400 hover:to-cyan-400"
              >
                Confirm Plan Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
