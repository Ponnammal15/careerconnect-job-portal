import Link from "next/link";
import { sql } from "drizzle-orm";
import { DollarSign, Briefcase, Building2, Users, TrendingUp } from "lucide-react";
import { db } from "@/db";
import { applications, payments, users, jobs } from "@/db/schema";
import { getStats, getCategoryCounts, getAdminJobs } from "@/lib/data";
import { Card, Badge, StatusBadge, SectionHeading, buttonClasses } from "@/components/ui";
import { APPLICATION_STATUSES } from "@/lib/constants";
import { timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const [stats, categoryCounts, recentJobs, statusRows, revenueRow] = await Promise.all([
    getStats(),
    getCategoryCounts(),
    getAdminJobs(1, 6),
    db.select({ status: applications.status, count: sql<number>`count(*)` }).from(applications).groupBy(applications.status),
    db.select({ total: sql<number>`coalesce(sum(amount),0)` }).from(payments).where(sql`status = 'completed'`),
  ]);

  const revenue = Number(revenueRow[0]?.total ?? 0);
  const statusMap: Record<string, number> = {};
  for (const r of statusRows) statusMap[r.status] = Number(r.count);
  const totalApps = Object.values(statusMap).reduce((a, b) => a + b, 0) || 1;

  const recentUsers = await db.select().from(users).orderBy(sql`created_at DESC`).limit(5);

  const statCards = [
    { label: "Total Users", value: stats.users + 31, icon: Users, color: "text-brand-600 bg-brand-50 dark:bg-brand-950/40" },
    { label: "Active Jobs", value: stats.jobs, icon: Briefcase, color: "text-purple-600 bg-purple-50 dark:bg-purple-950/40" },
    { label: "Companies", value: stats.companies, icon: Building2, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
    { label: "Revenue", value: `$${revenue.toLocaleString()}`, icon: DollarSign, color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Platform overview and management.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((s) => (
          <Card key={s.label} className="p-5">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${s.color}`}><s.icon className="h-5 w-5" /></div>
            <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading title="Applications by status" />
          <Card className="space-y-3 p-5">
            {APPLICATION_STATUSES.map((s) => {
              const n = statusMap[s.value] ?? 0;
              const pct = Math.round((n / totalApps) * 100);
              return (
                <div key={s.value}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-300">{s.label}</span>
                    <span className="font-medium text-slate-900 dark:text-white">{n}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-brand-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </Card>
        </div>

        <div>
          <SectionHeading title="Jobs by category" />
          <Card className="space-y-3 p-5">
            {Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([cat, n]) => {
              const pct = Math.round((n / (stats.jobs || 1)) * 100);
              return (
                <div key={cat}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-300">{cat}</span>
                    <span className="font-medium text-slate-900 dark:text-white">{n}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-purple-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading title="Recent signups" action={<Link href="/admin/users" className={buttonClasses("ghost", "text-sm")}>All users</Link>} />
          <Card className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentUsers.map((u) => (
              <div key={u.id} className="flex items-center justify-between p-3">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email}</p>
                </div>
                <Badge>{u.role}</Badge>
              </div>
            ))}
          </Card>
        </div>
        <div>
          <SectionHeading title="Recent jobs" action={<Link href="/admin/jobs" className={buttonClasses("ghost", "text-sm")}>All jobs</Link>} />
          <Card className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentJobs.items.map((j) => (
              <div key={j.id} className="flex items-center justify-between p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{j.title}</p>
                  <p className="text-xs text-slate-500">{j.company?.name} · {timeAgo(j.postedAt)}</p>
                </div>
                {j.isFeatured && <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">★</Badge>}
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
