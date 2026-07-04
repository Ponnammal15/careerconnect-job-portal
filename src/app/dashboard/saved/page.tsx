import Link from "next/link";
import { Heart } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getSavedJobs } from "@/lib/data";
import { JobCard } from "@/components/job-card";
import { EmptyState, buttonClasses } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function SavedJobsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const saved = await getSavedJobs(user.id);
  const jobs = saved.map((s) => s.job).filter(Boolean) as NonNullable<(typeof saved)[number]["job"]>[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Saved Jobs</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {saved.length} {saved.length === 1 ? "job" : "jobs"} you've saved for later.
        </p>
      </div>

      {jobs.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-10 w-10" />}
          title="No saved jobs yet"
          description="Tap the bookmark icon on any job to save it here."
          action={<Link href="/jobs" className={buttonClasses("primary")}>Browse jobs</Link>}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
