"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { api } from "@/lib/api";
import { Card, buttonClasses } from "@/components/ui";
import { CATEGORIES, JOB_TYPES, WORK_MODES, EXPERIENCE_LEVELS } from "@/lib/constants";
import { toast } from "sonner";
import type { JobWithCompany } from "@/lib/data";

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800";

export function JobForm({ job }: { job?: JobWithCompany }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const editing = !!job;

  const [form, setForm] = useState({
    title: job?.title ?? "",
    category: job?.category ?? "Software Development",
    jobType: job?.jobType ?? "Full-time",
    workMode: job?.workMode ?? "Remote",
    experienceLevel: job?.experienceLevel ?? "Mid",
    location: job?.location ?? "",
    salaryMin: job?.salaryMin ?? "",
    salaryMax: job?.salaryMax ?? "",
    vacancies: job?.vacancies ?? 1,
    deadline: job?.deadline ? new Date(job.deadline).toISOString().slice(0, 10) : "",
    skills: (job?.skills ?? []).join(", "),
    description: job?.description ?? "",
    responsibilities: job?.responsibilities ?? "",
    qualifications: job?.qualifications ?? "",
    benefits: job?.benefits ?? "",
    isFeatured: job?.isFeatured ?? false,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      salaryMin: form.salaryMin ? Number(form.salaryMin) : null,
      salaryMax: form.salaryMax ? Number(form.salaryMax) : null,
      vacancies: Number(form.vacancies),
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editing && job) {
        await api(`/api/jobs/${job.id}`, { method: "PUT", body: JSON.stringify(payload) });
        toast.success("Job updated");
      } else {
        await api("/api/jobs", { method: "POST", body: JSON.stringify(payload) });
        toast.success("Job posted successfully! 🎉");
      }
      router.push("/employer/jobs");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save job");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <Card className="space-y-4 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Job title *">
            <input required value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Senior React Developer" className={inputCls} />
          </Field>
          <Field label="Category">
            <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
              {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Location">
            <input value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="City or Remote" className={inputCls} />
          </Field>
          <Field label="Work mode">
            <select value={form.workMode} onChange={(e) => set("workMode", e.target.value as typeof form.workMode)} className={inputCls}>
              {WORK_MODES.map((m) => <option key={m}>{m}</option>)}
            </select>
          </Field>
          <Field label="Job type">
            <select value={form.jobType} onChange={(e) => set("jobType", e.target.value as typeof form.jobType)} className={inputCls}>
              {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Experience level">
            <select value={form.experienceLevel} onChange={(e) => set("experienceLevel", e.target.value)} className={inputCls}>
              {EXPERIENCE_LEVELS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </Field>
          <Field label="Salary min (USD)">
            <input type="number" value={form.salaryMin} onChange={(e) => set("salaryMin", e.target.value as never)} placeholder="80000" className={inputCls} />
          </Field>
          <Field label="Salary max (USD)">
            <input type="number" value={form.salaryMax} onChange={(e) => set("salaryMax", e.target.value as never)} placeholder="130000" className={inputCls} />
          </Field>
          <Field label="Vacancies">
            <input type="number" min={1} value={form.vacancies} onChange={(e) => set("vacancies", Number(e.target.value) as never)} className={inputCls} />
          </Field>
          <Field label="Application deadline">
            <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)} className={inputCls} />
          </Field>
        </div>
        <Field label="Skills (comma separated)">
          <input value={form.skills} onChange={(e) => set("skills", e.target.value)} placeholder="React, TypeScript, Node.js" className={inputCls} />
        </Field>
      </Card>

      <Card className="space-y-4 p-5">
        <Field label="Job description *">
          <textarea required rows={4} value={form.description} onChange={(e) => set("description", e.target.value)} className={inputCls} />
        </Field>
        <Field label="Responsibilities (one per line)">
          <textarea rows={5} value={form.responsibilities} onChange={(e) => set("responsibilities", e.target.value)} className={inputCls} />
        </Field>
        <Field label="Qualifications (one per line)">
          <textarea rows={5} value={form.qualifications} onChange={(e) => set("qualifications", e.target.value)} className={inputCls} />
        </Field>
        <Field label="Benefits (one per line)">
          <textarea rows={3} value={form.benefits} onChange={(e) => set("benefits", e.target.value)} className={inputCls} />
        </Field>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          <input type="checkbox" checked={form.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
          Mark as featured job
        </label>
      </Card>

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className={buttonClasses("gradient")}>
          <Save className="h-4 w-4" /> {loading ? "Saving..." : editing ? "Update job" : "Post job"}
        </button>
        <button type="button" onClick={() => router.back()} className={buttonClasses("outline")}>Cancel</button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      {children}
    </div>
  );
}
