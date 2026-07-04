import Link from "next/link";
import { ArrowRight, Briefcase, Plus, TrendingUp, Users, CalendarClock } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getEmployerStats, getEmployerJobs, getEmployerApplications } from "@/lib/data";
import { Card, StatusBadge, buttonClasses, SectionHeading, Badge, EmptyState } from "@/components/ui";
import { timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function EmployerHome() {
  const user = await getCurrentUser();
  if (!user) return null;
  const [stats, jobs, applications] = await Promise.all([
    getEmployerStats(user.id),
    getEmployerJobs(user.id),
    getEmployerApplications(user.id),
  ]);

  const statCards = [
    { label: "Active Jobs", value: stats.jobs, icon: Briefcase, color: "text-brand-600 bg-brand-50 dark:bg-brand-950/40" },
    { label: "Applications", value: stats.applications, icon: Users, color: "text-purple-600 bg-purple-50 dark:bg-purple-950/40" },
    { label: "Shortlisted", value: stats.shortlisted, icon: TrendingUp, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
    { label: "Interviews", value: stats.interviews, icon: CalendarClock, color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40" },
  ];

  const recentApps = applications.slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Recruiter Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage your jobs, applicants, and hiring pipeline.</p>
        </div>
        <Link href="/employer/jobs/new" className={buttonClasses("gradient")}>
          <Plus className="h-4 w-4" /> Post a Job
        </Link>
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
          <SectionHeading title="Recent applicants" action={<Link href="/employer/applicants" className={buttonClasses("ghost", "text-sm")}>View all <ArrowRight className="h-4 w-4" /></Link>} />
          {recentApps.length === 0 ? (
            <EmptyState title="No applicants yet" description="Once candidates apply, they'll show up here." />
          ) : (
            <div className="space-y-3">
              {recentApps.map((app) => (
                <Card key={app.id} className="flex items-center justify-between p-4">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900 dark:text-white">{app.applicant?.name}</p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{app.job?.title} · {timeAgo(app.appliedAt)}</p>
                  </div>
                  <StatusBadge status={app.status} />
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <SectionHeading title="Your job postings" action={<Link href="/employer/jobs" className={buttonClasses("ghost", "text-sm")}>Manage <ArrowRight className="h-4 w-4" /></Link>} />
          {jobs.length === 0 ? (
            <EmptyState title="No jobs posted" description="Post your first job to start receiving applications." action={<Link href="/employer/jobs/new" className={buttonClasses("primary")}>Post a job</Link>} />
          ) : (
            <div className="space-y-3">
              {jobs.slice(0, 5).map((job) => (
                <Card key={job.id} className="flex items-center justify-between p-4">
                  <div className="min-w-0">
                    <Link href={`/employer/jobs/${job.id}/edit`} className="truncate font-medium text-slate-900 hover:text-brand-600 dark:text-white">{job.title}</Link>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{job.location} · {job.workMode}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge>{job.vacancies} open</Badge>
                    {job.isFeatured && <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">★</Badge>}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
