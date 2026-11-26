"use client";

import React, { useState } from "react";
import { BlueHelmLogoIcon, CloseIcon, MenuIcon } from "./Icons";

interface NavbarProps {
  onRequestDemo: () => void;
  onLoginClick?: () => void;
  currentUser?: import("@/types/api").UserProfile | null;
  onOpenDashboard?: () => void;
}

const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Modules", href: "#modules" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#recognition" },
];

export function Navbar({
  onRequestDemo,
  onLoginClick,
  currentUser,
  onOpenDashboard,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="glass-header sticky top-0 z-40 border-b border-slate-800/80">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#platform"
          className="inline-flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          aria-label="BlueHelm home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-teal-400/35 bg-gradient-to-br from-teal-500/20 via-slate-900 to-cyan-500/15 text-teal-300 shadow-teal-glow">
            <BlueHelmLogoIcon className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            BlueHelm
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
            {currentUser ? (
              <button
                type="button"
                onClick={onOpenDashboard}
                className="flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-300 hover:bg-teal-500/20"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                Console ({currentUser.role})
              </button>
            ) : (
              <button
                type="button"
                onClick={onLoginClick}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Login
              </button>
            )}
            <button
              type="button"
              onClick={onRequestDemo}
              className="rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-all hover:from-teal-400 hover:to-cyan-400 hover:shadow-teal-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712]"
            >
              Request Demo
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-800/80 bg-[#050A18] px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-800 pt-4">
            {currentUser ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDashboard?.();
                }}
                className="rounded-lg border border-teal-500/40 bg-teal-500/10 px-4 py-2 text-center text-sm font-semibold text-teal-300"
              >
                Open Console ({currentUser.full_name})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLoginClick?.();
                }}
                className="rounded-lg border border-slate-700 px-4 py-2 text-center text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                Login
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestDemo();
              }}
              className="rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              Request Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
