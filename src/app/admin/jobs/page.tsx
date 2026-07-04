"use client";

import { useEffect, useState } from "react";
import { Search, Star, Trash2, Power } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { Card, Badge, Skeleton, buttonClasses, cn } from "@/components/ui";
import { toast } from "sonner";
import type { JobWithCompany } from "@/lib/data";

type Result = { items: JobWithCompany[]; total: number; page: number; totalPages: number };

export default function AdminJobsPage() {
  const [data, setData] = useState<Result | null>(null);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page), pageSize: "15" });
    if (q) params.set("q", q);
    setData(null);
    api<Result>(`/api/admin/jobs?${params}`).then(setData).catch(() => setData({ items: [], total: 0, page: 1, totalPages: 1 }));
  }, [q, page]);

  async function patch(id: string, body: Record<string, unknown>) {
    try {
      await api("/api/admin/jobs", { method: "PATCH", body: JSON.stringify({ id, ...body }) });
      setData((p) => p ? { ...p, items: p.items.map((j) => j.id === id ? { ...j, ...body } as JobWithCompany : j) } : p);
      toast.success("Updated");
    } catch { toast.error("Failed"); }
  }

  async function remove(id: string) {
    if (!confirm("Delete this job?")) return;
    try {
      await api(`/api/admin/jobs?id=${id}`, { method: "DELETE" });
      setData((p) => p ? { ...p, items: p.items.filter((j) => j.id !== id) } : p);
      toast.success("Job deleted");
    } catch { toast.error("Could not delete"); }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Job Management</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{data?.total ?? 0} total jobs.</p>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search jobs..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800" />
      </div>

      {!data ? (
        <div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}</div>
      ) : (
        <Card className="divide-y divide-slate-100 dark:divide-slate-800">
          {data.items.map((j) => (
            <div key={j.id} className="flex items-center gap-3 p-3">
              <div className="min-w-0 flex-1">
                <Link href={`/jobs/${j.id}`} className="truncate text-sm font-medium text-slate-900 hover:text-brand-600 dark:text-white">{j.title}</Link>
                <p className="truncate text-xs text-slate-500">{j.company?.name} · {j.location}</p>
              </div>
              <Badge className={cn(!j.isActive && "bg-slate-300 text-slate-600")}>{j.isActive ? "active" : "closed"}</Badge>
              <div className="flex gap-1">
                <button onClick={() => patch(j.id, { isFeatured: !j.isFeatured })} title="Toggle featured" className={cn("grid h-9 w-9 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800", j.isFeatured ? "text-amber-500" : "text-slate-400")}>
                  <Star className={cn("h-4 w-4", j.isFeatured && "fill-current")} />
                </button>
                <button onClick={() => patch(j.id, { isActive: !j.isActive })} title="Toggle active" className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Power className="h-4 w-4" />
                </button>
                <button onClick={() => remove(j.id)} title="Delete" className="grid h-9 w-9 place-items-center rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </Card>
      )}

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className={buttonClasses("outline")}>Prev</button>
          <span className="text-sm text-slate-500">Page {page} of {data.totalPages}</span>
          <button disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)} className={buttonClasses("outline")}>Next</button>
        </div>
      )}
    </div>
  );
}
