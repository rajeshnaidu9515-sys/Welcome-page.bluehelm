"use client";

import React, { useEffect, useState } from "react";
import { fetchDashboardSummary } from "@/lib/api";
import { DashboardSummaryResponse, UserProfile } from "@/types/api";
import { CloseIcon } from "./Icons";

interface ProtectedDashboardModalProps {
  token: string | null;
  user: UserProfile | null;
  onLogout: () => void;
  onClose: () => void;
}

export function ProtectedDashboardModal({
  token,
  user,
  onLogout,
  onClose,
}: ProtectedDashboardModalProps) {
  const [summary, setSummary] = useState<DashboardSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchDashboardSummary(token!);
        if (active) setSummary(data);
      } catch {
        if (active) setError("Session invalid or unauthorized. Please re-authenticate.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [token]);

  if (!token || !user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dashboard-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-800 bg-[#070D1F] p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-400">
                Authenticated Protected Console
              </p>
            </div>
            <h2 id="dashboard-modal-title" className="mt-1 font-display text-xl font-bold text-white">
              Welcome, {user.full_name}
            </h2>
            <p className="text-xs text-slate-400">
              {user.email} &bull; Role: <span className="font-mono text-cyan-300">{user.role}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:border-slate-700 hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {loading ? (
            <div className="py-8 text-center text-sm text-slate-400">
              Loading protected telemetry from FastAPI backend...
            </div>
          ) : error ? (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200">
              {error}
            </div>
          ) : summary ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Recorded Report Requests
                  </span>
                  <p className="mt-2 font-display text-3xl font-extrabold text-white">
                    {summary.metrics.report_requests_total}
                  </p>
                  <p className="mt-1 text-[11px] text-teal-300">Live SQLite persistence</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Active Threat Subscribers
                  </span>
                  <p className="mt-2 font-display text-3xl font-extrabold text-white">
                    {summary.metrics.newsletter_subscribers_total}
                  </p>
                  <p className="mt-1 text-[11px] text-cyan-300">Deduplicated newsletter intake</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4 text-xs text-slate-300">
                <span className="font-semibold text-white">JWT Access Verified:</span>
                <p className="mt-1 text-slate-400">
                  This protected view queries <code className="font-mono text-cyan-300">GET /api/dashboard/summary</code> with your signed Bearer JWT and confirms RBAC role permissions.
                </p>
              </div>
            </>
          ) : null}

          <div className="flex items-center justify-between border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onLogout}
              className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
            >
              Sign Out (Logout)
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
            >
              Close Console
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
