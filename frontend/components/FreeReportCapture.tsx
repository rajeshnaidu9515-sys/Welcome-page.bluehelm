"use client";

import React, { useState } from "react";
import { ApiClientError, submitReportRequest } from "@/lib/api";
import { ReportRequestResponse } from "@/types/api";
import { ArrowRightIcon, FeatureIcon } from "./Icons";

interface FreeReportCaptureProps {
  domainInputRef?: React.RefObject<HTMLInputElement | null>;
}

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/;
const DOMAIN_RE =
  /^(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

export function FreeReportCapture({ domainInputRef }: FreeReportCaptureProps) {
  const [domain, setDomain] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReportRequestResponse | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);
    setReceipt(null);

    const normalizedDomain = domain.trim().toLowerCase();
    const normalizedEmail = email.trim().toLowerCase();

    if (!DOMAIN_RE.test(normalizedDomain)) {
      setErrorMsg("Enter a valid domain such as your-company.com.");
      return;
    }
    if (!EMAIL_RE.test(normalizedEmail)) {
      setErrorMsg("Enter a valid work email address.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitReportRequest({
        domain: normalizedDomain,
        email: normalizedEmail,
      });
      setReceipt(response);
      setDomain("");
      setEmail("");
    } catch (err) {
      if (err instanceof ApiClientError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg(
          "Unable to submit request right now. Ensure the BlueHelm API is running."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="free-report"
      aria-labelledby="free-report-heading"
      className="relative border-b border-slate-800/70 bg-[#050B1B]/90 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-teal-500/25 bg-[#081024]/95 p-6 shadow-cyan-glow sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
                Free Dark Web Exposure Brief
              </p>
              <h2
                id="free-report-heading"
                className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl"
              >
                Request your organization&apos;s dark web report
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Submit your corporate domain and work email to register a
                dedicated dark web &amp; Scout EASM summary request.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full max-w-xl space-y-3"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="report-domain" className="sr-only">
                    Company Domain
                  </label>
                  <input
                    ref={domainInputRef}
                    id="report-domain"
                    name="domain"
                    type="text"
                    inputMode="url"
                    autoComplete="off"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="your-company.com"
                    maxLength={253}
                    required
                    className="w-full rounded-xl border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-400 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                  />
                </div>

                <div>
                  <label htmlFor="report-email" className="sr-only">
                    Work Email
                  </label>
                  <input
                    id="report-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="security@your-company.com"
                    maxLength={254}
                    required
                    className="w-full rounded-xl border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-400 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-all hover:from-teal-400 hover:to-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting ? "Recording Request..." : "Get Your Free Report"}
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-lg border border-amber-400/40 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200"
                >
                  {errorMsg}
                </p>
              )}

              {receipt && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-teal-400/40 bg-teal-500/10 px-3.5 py-2.5 text-xs text-teal-100"
                >
                  <FeatureIcon
                    name="check"
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-300"
                  />
                  <div>
                    <p className="font-semibold">
                      Report request recorded for {receipt.domain}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-teal-200/90">
                      Reference ID: {receipt.id}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
