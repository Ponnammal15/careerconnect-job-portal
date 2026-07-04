"use client";

import { useEffect, useState } from "react";
import { Ban, CheckCircle2, Search, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { Avatar, Card, Badge, Skeleton, buttonClasses, cn } from "@/components/ui";
import { toast } from "sonner";
import type { UserPublic } from "@/lib/data";

type Result = { items: UserPublic[]; total: number; page: number; totalPages: number };

export default function AdminUsersPage() {
  const [data, setData] = useState<Result | null>(null);
  const [role, setRole] = useState("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page), pageSize: "15" });
    if (role !== "all") params.set("role", role);
    if (q) params.set("q", q);
    setData(null);
    api<Result>(`/api/admin/users?${params}`)
      .then(setData)
      .catch(() => setData({ items: [], total: 0, page: 1, totalPages: 1 }));
  }, [role, q, page]);

  async function toggleBlock(u: UserPublic) {
    try {
      await api(`/api/admin/users`, { method: "PATCH", body: JSON.stringify({ id: u.id, isBlocked: !u.isBlocked }) });
      setData((p) => p ? { ...p, items: p.items.map((x) => x.id === u.id ? { ...x, isBlocked: !x.isBlocked } : x) } : p);
      toast.success(u.isBlocked ? "User unblocked" : "User blocked");
    } catch { toast.error("Action failed"); }
  }

  async function remove(u: UserPublic) {
    if (!confirm(`Delete ${u.name}? This cannot be undone.`)) return;
    try {
      await api(`/api/admin/users?id=${u.id}`, { method: "DELETE" });
      setData((p) => p ? { ...p, items: p.items.filter((x) => x.id !== u.id) } : p);
      toast.success("User deleted");
    } catch { toast.error("Could not delete"); }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">User Management</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{data?.total ?? 0} total users.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search by name or email..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800" />
        </div>
        <select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800">
          <option value="all">All roles</option>
          <option value="jobseeker">Job Seekers</option>
          <option value="employer">Employers</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {!data ? (
        <div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}</div>
      ) : (
        <Card className="divide-y divide-slate-100 dark:divide-slate-800">
          {data.items.map((u) => (
            <div key={u.id} className="flex items-center gap-3 p-3">
              <Avatar name={u.name} color={u.avatarColor} size={40} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{u.name} {u.isPremium && <span className="text-xs text-amber-500">★</span>}</p>
                <p className="truncate text-xs text-slate-500">{u.email}</p>
              </div>
              <Badge className={cn(u.role === "admin" && "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300", u.isBlocked && "bg-slate-300 text-slate-600")}>
                {u.isBlocked ? "blocked" : u.role}
              </Badge>
              <div className="flex gap-1">
                <button onClick={() => toggleBlock(u)} title={u.isBlocked ? "Unblock" : "Block"} className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                  {u.isBlocked ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Ban className="h-4 w-4 text-amber-500" />}
                </button>
                <button onClick={() => remove(u)} title="Delete" className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-rose-50 dark:hover:bg-rose-950/40">
                  <Trash2 className="h-4 w-4 text-rose-500" />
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
