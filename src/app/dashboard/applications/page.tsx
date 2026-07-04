import Link from "next/link";
import { Briefcase } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getUserApplications } from "@/lib/data";
import { Card, StatusBadge, Badge, EmptyState, buttonClasses } from "@/components/ui";
import { timeAgo, formatDate } from "@/lib/utils";
import { APPLICATION_STATUSES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const applications = await getUserApplications(user.id);

  const byStatus = APPLICATION_STATUSES.map((s) => ({
    ...s,
    count: applications.filter((a) => a.status === s.value).length,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Applications</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Track the status of every job you've applied to.
        </p>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {byStatus.map((s) => (
          <Card key={s.value} className="p-4 text-center">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.count}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </Card>
        ))}
      </div>

      {applications.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-10 w-10" />}
          title="No applications yet"
          description="Browse jobs and apply to start tracking your applications here."
          action={<Link href="/jobs" className={buttonClasses("primary")}>Browse jobs</Link>}
        />
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <Card key={app.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Link href={`/jobs/${app.job?.id}`} className="font-semibold text-slate-900 hover:text-brand-600 dark:text-white">
                    {app.job?.title}
                  </Link>
                  <StatusBadge status={app.status} />
                </div>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{app.company?.name}</p>
                <p className="mt-1 text-xs text-slate-400">
                  Applied {timeAgo(app.appliedAt)} · {app.job?.location} · {app.job?.workMode}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {app.job && <Badge>{formatDate(app.job.deadline ?? app.appliedAt)}</Badge>}
                <Link href={`/jobs/${app.job?.id}`} className={buttonClasses("outline")}>View job</Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
