"use client";

import React, { useState } from "react";
import { ApiClientError, subscribeNewsletter } from "@/lib/api";
import {
  ArrowRightIcon,
  BlueHelmLogoIcon,
  SocialGithubIcon,
  SocialLinkedinIcon,
  SocialXIcon,
} from "./Icons";

interface FooterProps {
  onSelectModule: (slug: string) => void;
}

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/;

const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "BlueHelm Overview", href: "#platform" },
      { label: "Scout EASM", href: "#modules", moduleSlug: "autonomous-exposure-management" },
      { label: "Core SIEM", href: "#platform" },
      { label: "Free Exposure Report", href: "#free-report" },
    ],
  },
  {
    title: "Modules",
    links: [
      { label: "Dark Web Monitoring", href: "#modules", moduleSlug: "dark-web-monitoring" },
      {
        label: "Autonomous Exposure",
        href: "#modules",
        moduleSlug: "autonomous-exposure-management",
      },
      { label: "Brand Protection", href: "#modules", moduleSlug: "brand-protection" },
      {
        label: "Supply Chain Intelligence",
        href: "#modules",
        moduleSlug: "supply-chain-intelligence",
      },
    ],
  },
  {
    title: "Use Cases",
    links: [
      { label: "Credential Leak Triage", href: "#modules", moduleSlug: "dark-web-monitoring" },
      { label: "Ransomware Early Warning", href: "#modules", moduleSlug: "dark-web-monitoring" },
      {
        label: "Third-Party Risk",
        href: "#modules",
        moduleSlug: "supply-chain-intelligence",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Industry Recognition", href: "#recognition" },
      { label: "Security Teams", href: "#testimonials" },
      { label: "Request Report Brief", href: "#free-report" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About BlueHelm", href: "#platform" },
      { label: "Trust & OWASP Standards", href: "#recognition" },
      { label: "Contact Security", href: "#free-report" },
    ],
  },
] as const;

export function Footer({ onSelectModule }: FooterProps) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubscribe = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const normalized = email.trim().toLowerCase();
    if (!EMAIL_RE.test(normalized)) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await subscribeNewsletter({ email: normalized });
      setStatusMessage({
        type: "success",
        text: "Subscribed to BlueHelm security briefings.",
      });
      setEmail("");
    } catch (err) {
      if (err instanceof ApiClientError) {
        setStatusMessage({ type: "error", text: err.message });
      } else {
        setStatusMessage({
          type: "error",
          text: "Unable to subscribe right now. Please try again.",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#02050E] pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Newsletter Signup Band */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800/90 bg-[#070E1F]/80 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <h2 className="font-display text-lg font-bold text-white">
              Dark Web &amp; Threat Intelligence Briefings
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Receive concise updates on credential leaks, ransomware trends, and
              BlueHelm platform releases.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            noValidate
            className="w-full max-w-md space-y-2"
          >
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Newsletter email address
              </label>
              <input
                id="newsletter-email"
                name="newsletterEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                maxLength={254}
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Subscribing..." : "Subscribe"}
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>

            {statusMessage && (
              <p
                role={statusMessage.type === "error" ? "alert" : "status"}
                className={`text-xs ${
                  statusMessage.type === "success"
                    ? "text-teal-300"
                    : "text-amber-300"
                }`}
              >
                {statusMessage.text}
              </p>
            )}
          </form>
        </div>

        {/* Link Columns */}
        <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a
              href="#platform"
              className="inline-flex items-center gap-2 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-400/35 bg-teal-500/15 text-teal-300">
                <BlueHelmLogoIcon className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold tracking-tight">
                BlueHelm
              </span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Scout EASM, Core SIEM, and Dark Web Monitoring engineered for
              resilient security teams.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="#platform"
                aria-label="BlueHelm on GitHub"
                className="rounded-lg border border-slate-800 p-2 text-slate-400 transition-colors hover:border-teal-400/40 hover:text-white"
              >
                <SocialGithubIcon />
              </a>
              <a
                href="#platform"
                aria-label="BlueHelm on LinkedIn"
                className="rounded-lg border border-slate-800 p-2 text-slate-400 transition-colors hover:border-teal-400/40 hover:text-white"
              >
                <SocialLinkedinIcon />
              </a>
              <a
                href="#platform"
                aria-label="BlueHelm on X"
                className="rounded-lg border border-slate-800 p-2 text-slate-400 transition-colors hover:border-teal-400/40 hover:text-white"
              >
                <SocialXIcon />
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => {
                        if ("moduleSlug" in link && link.moduleSlug) {
                          onSelectModule(link.moduleSlug);
                        }
                      }}
                      className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 BlueHelm Security. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#recognition" className="hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#recognition" className="hover:text-slate-300">
              Terms of Service
            </a>
            <a href="#free-report" className="hover:text-slate-300">
              Security &amp; Responsible Disclosure
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
