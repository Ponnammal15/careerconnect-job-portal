"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, WORK_MODES, JOB_TYPES, EXPERIENCE_LEVELS, INDUSTRIES } from "@/lib/constants";

const SALARY_OPTIONS = [
  { value: "0", label: "Any salary" },
  { value: "50000", label: "$50k+" },
  { value: "80000", label: "$80k+" },
  { value: "120000", label: "$120k+" },
  { value: "160000", label: "$160k+" },
];

const SORT_OPTIONS = [
  { value: "latest", label: "Newest first" },
  { value: "salary", label: "Highest salary" },
  { value: "oldest", label: "Oldest first" },
];

export function JobFilters({ resultCount }: { resultCount: number }) {
  const router = useRouter();
  const params = useSearchParams();
  const [isPending] = useTransition();

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (!value || value === "all" || value === "0") next.delete(key);
    else next.set(key, value);
    next.delete("page");
    router.push(`/jobs?${next.toString()}`);
  }

  function clearAll() {
    router.push("/jobs");
  }

  const hasFilters =
    params.get("q") ||
    params.get("category") ||
    params.get("workMode") ||
    params.get("jobType") ||
    params.get("experience") ||
    params.get("industry") ||
    params.get("location") ||
    (params.get("salaryMin") && params.get("salaryMin") !== "0");

  return (
    <div className="lg:sticky lg:top-20">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </h2>
          {hasFilters && (
            <button onClick={clearAll} className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400">
              Clear all
            </button>
          )}
        </div>

        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            defaultValue={params.get("q") ?? ""}
            key={params.get("q") ?? ""}
            placeholder="Search jobs..."
            onChange={(e) => update("q", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <div className="space-y-4">
          <Field label="Category">
            <Select value={params.get("category") ?? "all"} onChange={(v) => update("category", v)}>
              <option value="all">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </Select>
          </Field>

          <Field label="Work mode">
            <Select value={params.get("workMode") ?? "all"} onChange={(v) => update("workMode", v)}>
              <option value="all">Any mode</option>
              {WORK_MODES.map((m) => <option key={m} value={m}>{m}</option>)}
            </Select>
          </Field>

          <Field label="Job type">
            <Select value={params.get("jobType") ?? "all"} onChange={(v) => update("jobType", v)}>
              <option value="all">Any type</option>
              {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </Select>
          </Field>

          <Field label="Experience">
            <Select value={params.get("experience") ?? "all"} onChange={(v) => update("experience", v)}>
              <option value="all">Any level</option>
              {EXPERIENCE_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}
            </Select>
          </Field>

          <Field label="Industry">
            <Select value={params.get("industry") ?? "all"} onChange={(v) => update("industry", v)}>
              <option value="all">All industries</option>
              {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
            </Select>
          </Field>

          <Field label="Location">
            <input
              defaultValue={params.get("location") ?? ""}
              key={params.get("location") ?? "loc"}
              placeholder="City or Remote"
              onChange={(e) => update("location", e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
            />
          </Field>

          <Field label="Minimum salary">
            <Select value={params.get("salaryMin") ?? "0"} onChange={(v) => update("salaryMin", v)}>
              {SALARY_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </Select>
          </Field>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between px-1">
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </span>
        {isPending && <span className="text-xs text-brand-600">Updating…</span>}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</label>
      {children}
    </div>
  );
}

function Select({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
    >
      {children}
    </select>
  );
}
