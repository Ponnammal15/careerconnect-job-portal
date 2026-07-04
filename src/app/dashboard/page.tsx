import Link from "next/link";
import { ArrowRight, Briefcase, CalendarClock, Heart, TrendingUp, Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import {
  getUserApplications,
  getSavedJobs,
  getRecommendedJobs,
  getInterviewsFor,
} from "@/lib/data";
import { Card, StatusBadge, buttonClasses, SectionHeading, Badge, EmptyState } from "@/components/ui";
import { JobCard } from "@/components/job-card";
import { timeAgo, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardHome() {
  const user = await getCurrentUser();
  if (!user) return null;

  const [applications, saved, recommended, interviews] = await Promise.all([
    getUserApplications(user.id),
    getSavedJobs(user.id),
    getRecommendedJobs(user.id, 3),
    getInterviewsFor(user.id, "candidate"),
  ]);

  const upcoming = interviews.filter((i) => new Date(i.scheduledAt) > new Date()).slice(0, 3);
  const userSkills = new Set(user.skills ?? []);

  // Profile completeness
  const checks = [
    !!user.bio,
    !!user.headline,
    !!user.location,
    (user.skills?.length ?? 0) >= 3,
    !!user.resumeUrl,
    !!user.experienceYears,
  ];
  const completeness = Math.round((checks.filter(Boolean).length / checks.length) * 100);

  const stats = [
    { label: "Applications", value: applications.length, icon: Briefcase, color: "text-brand-600 bg-brand-50 dark:bg-brand-950/40" },
    { label: "Saved Jobs", value: saved.length, icon: Heart, color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40" },
    { label: "Interviews", value: interviews.length, icon: CalendarClock, color: "text-purple-600 bg-purple-50 dark:bg-purple-950/40" },
    { label: "Profile", value: `${completeness}%`, icon: TrendingUp, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Welcome back, {user.name.split(" ")[0]} 👋
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Here's what's happening with your job search.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${s.color}`}>
              <s.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* Profile completeness banner */}
      {completeness < 100 && (
        <Card className="flex flex-col items-start justify-between gap-3 bg-gradient-to-r from-brand-50 to-purple-50 p-5 dark:from-brand-950/40 dark:to-purple-950/40 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Your profile is {completeness}% complete</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Complete your profile to get noticed by recruiters and boost match accuracy.</p>
          </div>
          <Link href="/dashboard/profile" className={buttonClasses("primary", "shrink-0")}>
            Complete profile <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent applications */}
        <div>
          <SectionHeading title="Recent applications" />
          {applications.length === 0 ? (
            <EmptyState title="No applications yet" description="Start applying to jobs to track them here." action={<Link href="/jobs" className={buttonClasses("primary")}>Browse jobs</Link>} />
          ) : (
            <div className="space-y-3">
              {applications.slice(0, 5).map((app) => (
                <Card key={app.id} className="flex items-center justify-between p-4">
                  <div className="min-w-0">
                    <Link href={`/jobs/${app.job?.id}`} className="truncate font-medium text-slate-900 hover:text-brand-600 dark:text-white">
                      {app.job?.title}
                    </Link>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{app.company?.name}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <StatusBadge status={app.status} />
                    <span className="text-xs text-slate-400">{timeAgo(app.appliedAt)}</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming interviews */}
        <div>
          <SectionHeading title="Upcoming interviews" />
          {upcoming.length === 0 ? (
            <EmptyState title="No interviews scheduled" description="When employers schedule interviews, they'll appear here." />
          ) : (
            <div className="space-y-3">
              {upcoming.map((iv) => (
                <Card key={iv.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-900 dark:text-white">{iv.job?.title}</p>
                    <Badge>{iv.type}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{iv.company?.name}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                    <CalendarClock className="h-4 w-4" /> {formatDate(iv.scheduledAt)}
                  </p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended jobs */}
      {recommended.length > 0 && (
        <div>
          <SectionHeading
            eyebrow="AI matched"
            title="Recommended for you"
            description="Based on your skills and profile."
            action={<Link href="/dashboard/ai-tools" className={buttonClasses("outline")}>Why these? <Sparkles className="h-4 w-4" /></Link>}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((job) => {
              const match = Math.min(99, 55 + (job.skills ?? []).filter((s) => userSkills.has(s)).length * 9);
              return (
                <div key={job.id} className="relative">
                  <JobCard job={job} />
                  <span className="absolute right-12 top-4 z-10 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {match}% match
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
