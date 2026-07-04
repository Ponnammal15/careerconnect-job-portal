"use client";

import { useEffect, useState } from "react";
import { Building2, Globe, Save } from "lucide-react";
import { api } from "@/lib/api";
import { Card, CompanyLogo, buttonClasses, Skeleton, Badge } from "@/components/ui";
import { INDUSTRIES, COMPANY_SIZES } from "@/lib/constants";
import { toast } from "sonner";
import type { CompanyRow } from "@/lib/data";

const inputCls = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800";

export default function CompanyPage() {
  const [company, setCompany] = useState<CompanyRow | null | undefined>(undefined);
  const [form, setForm] = useState<Partial<CompanyRow>>({});

  useEffect(() => {
    api<{ company: CompanyRow | null }>("/api/company")
      .then((d) => setCompany(d.company))
      .catch(() => setCompany(null));
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      const data = await api<{ company: CompanyRow }>("/api/company", { method: "PATCH", body: JSON.stringify(form) });
      setCompany(data.company);
      setForm({});
      toast.success("Company updated");
    } catch {
      toast.error("Could not save");
    }
  }

  if (company === undefined) return <Skeleton className="h-96 w-full rounded-2xl" />;
  if (!company) {
    return (
      <Card className="p-8 text-center">
        <Building2 className="mx-auto h-10 w-10 text-slate-400" />
        <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">No company profile</h3>
        <p className="mt-1 text-sm text-slate-500">Your company was created when you registered. Contact support if it's missing.</p>
      </Card>
    );
  }

  const c = { ...company, ...form } as CompanyRow;
  const specialties = Array.isArray(form.specialties) ? form.specialties.join(", ") : (form.specialties === undefined ? (company.specialties ?? []).join(", ") : String(form.specialties));

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Company Profile</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage how your company appears to candidates.</p>
        </div>
        <button type="submit" disabled={Object.keys(form).length === 0} className={buttonClasses("primary")}><Save className="h-4 w-4" /> Save</button>
      </div>

      <Card className="flex items-center gap-4 p-5">
        <CompanyLogo name={c.name} color={c.logoColor} size={56} />
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{c.name}</p>
          <Badge>{c.industry} · {c.companySize}</Badge>
        </div>
      </Card>

      <Card className="space-y-4 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Company name"><input className={inputCls} value={c.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} /></F>
          <F label="Industry">
            <select className={inputCls} value={c.industry} onChange={(e) => setForm((p) => ({ ...p, industry: e.target.value }))}>
              {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
            </select>
          </F>
          <F label="Website"><div className="relative"><Globe className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input className={inputCls + " pl-9"} value={c.website ?? ""} onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))} /></div></F>
          <F label="Company size">
            <select className={inputCls} value={c.companySize ?? ""} onChange={(e) => setForm((p) => ({ ...p, companySize: e.target.value }))}>
              {COMPANY_SIZES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </F>
          <F label="Headquarters"><input className={inputCls} value={c.headquarters ?? ""} onChange={(e) => setForm((p) => ({ ...p, headquarters: e.target.value }))} /></F>
          <F label="Specialties (comma separated)"><input className={inputCls} value={specialties} onChange={(e) => setForm((p) => ({ ...p, specialties: e.target.value.split(",").map((s) => s.trim()) }))} /></F>
        </div>
        <F label="About the company"><textarea rows={4} className={inputCls} value={c.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} /></F>
      </Card>
    </form>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return (<div><label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>{children}</div>);
}
