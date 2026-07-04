"use client";

import { useState } from "react";
import { CalendarPlus, Download, Mail } from "lucide-react";
import { api } from "@/lib/api";
import { Avatar, Badge, StatusBadge, buttonClasses } from "@/components/ui";
import { APPLICATION_STATUSES } from "@/lib/constants";
import { toast } from "sonner";
import type { ApplicationWithApplicant } from "@/lib/data";

export function ApplicantRow({ app }: { app: ApplicationWithApplicant }) {
  const [status, setStatus] = useState(app.status);
  const [scheduling, setScheduling] = useState(false);
  const [when, setWhen] = useState("");

  async function changeStatus(value: string) {
    setStatus(value as typeof status);
    try {
      await api(`/api/applications/${app.id}`, { method: "PATCH", body: JSON.stringify({ status: value }) });
      toast.success(`Moved to ${value}`);
    } catch {
      toast.error("Could not update status");
      setStatus(app.status);
    }
  }

  async function schedule(e: React.FormEvent) {
    e.preventDefault();
    if (!when) return;
    try {
      await api("/api/interviews", { method: "POST", body: JSON.stringify({ applicationId: app.id, scheduledAt: new Date(when).toISOString(), type: "online" }) });
      toast.success("Interview scheduled & candidate notified");
      setScheduling(false);
      setStatus("interview");
    } catch {
      toast.error("Could not schedule interview");
    }
  }

  const a = app.applicant;
  if (!a) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <Avatar name={a.name} color={a.avatarColor} size={44} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-semibold text-slate-900 dark:text-white">{a.name}</p>
              <StatusBadge status={status} />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{a.headline} · {a.location}</p>
            <p className="mt-0.5 text-xs text-brand-600 dark:text-brand-400">{app.job?.title}</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {(a.skills ?? []).slice(0, 4).map((s) => <Badge key={s}>{s}</Badge>)}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2">
          <div className="flex gap-2">
            <a href={`mailto:${a.email}`} className={buttonClasses("outline", "px-3")}><Mail className="h-4 w-4" /></a>
            {a.resumeUrl && <a href={a.resumeUrl} className={buttonClasses("outline", "px-3")}><Download className="h-4 w-4" /></a>}
            <button onClick={() => setScheduling((v) => !v)} className={buttonClasses("outline", "px-3")}><CalendarPlus className="h-4 w-4" /></button>
          </div>
          <select value={status} onChange={(e) => changeStatus(e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800">
            {APPLICATION_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>

      {scheduling && (
        <form onSubmit={schedule} className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 dark:border-slate-800 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label className="mb-1 block text-xs font-medium text-slate-500">Schedule interview</label>
            <input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
          </div>
          <button type="submit" className={buttonClasses("primary")}>Confirm</button>
        </form>
      )}
    </div>
  );
}
