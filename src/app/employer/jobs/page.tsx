import Link from "next/link";
import { Eye, Pencil, Plus } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getEmployerJobs, getEmployerApplications } from "@/lib/data";
import { Card, Badge, buttonClasses, EmptyState } from "@/components/ui";
import { timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function EmployerJobsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const [jobs, applications] = await Promise.all([
    getEmployerJobs(user.id),
    getEmployerApplications(user.id),
  ]);

  const countFor = (jobId: string) => applications.filter((a) => a.jobId === jobId).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage Jobs</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{jobs.length} {jobs.length === 1 ? "job" : "jobs"} posted.</p>
        </div>
        <Link href="/employer/jobs/new" className={buttonClasses("gradient")}><Plus className="h-4 w-4" /> Post a Job</Link>
      </div>

      {jobs.length === 0 ? (
        <EmptyState title="No jobs yet" description="Post your first job to attract candidates." action={<Link href="/employer/jobs/new" className={buttonClasses("primary")}>Post a job</Link>} />
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <Card key={job.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/jobs/${job.id}`} className="font-semibold text-slate-900 hover:text-brand-600 dark:text-white">{job.title}</Link>
                  {job.isFeatured && <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">Featured</Badge>}
                  <Badge>{job.isActive ? "Active" : "Closed"}</Badge>
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {job.location} · {job.workMode} · Posted {timeAgo(job.postedAt)} · <span className="inline-flex items-center gap-1"><Eye className="h-3 w-3" />{job.views} views</span>
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Badge className="bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300">{countFor(job.id)} applicants</Badge>
                <Link href={`/employer/jobs/${job.id}/edit`} className={buttonClasses("outline")}><Pencil className="h-4 w-4" /> Edit</Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
