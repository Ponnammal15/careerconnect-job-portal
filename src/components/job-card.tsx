import Link from "next/link";
import { Briefcase, MapPin, Users, Wallet } from "lucide-react";
import { Card, CompanyLogo, Badge } from "@/components/ui";
import { SaveButton } from "@/components/save-button";
import { formatSalaryYearly, timeAgo, cn } from "@/lib/utils";
import type { JobWithCompany } from "@/lib/data";

export function JobCard({ job }: { job: JobWithCompany }) {
  return (
    <Card className="group relative overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      {job.isFeatured && (
        <div className="absolute left-0 top-0 bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
          Featured
        </div>
      )}
      <Link href={`/jobs/${job.id}`} className="block p-5">
        <div className="flex items-start gap-3">
          <CompanyLogo
            name={job.company?.name ?? "C"}
            color={job.company?.logoColor}
            size={44}
          />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold text-slate-900 transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
              {job.title}
            </h3>
            <p className="truncate text-sm text-slate-500 dark:text-slate-400">{job.company?.name}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {job.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" /> {job.workMode}
          </span>
          <span className="inline-flex items-center gap-1">
            <Wallet className="h-3.5 w-3.5" /> {formatSalaryYearly(job.salaryMin, job.salaryMax, job.currency)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> {job.vacancies} {job.vacancies === 1 ? "opening" : "openings"}
          </span>
        </div>

        {job.skills && job.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.skills.slice(0, 4).map((s) => (
              <Badge key={s} className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {s}
              </Badge>
            ))}
            {job.skills.length > 4 && (
              <Badge className="bg-slate-100 text-slate-500 dark:bg-slate-800">+{job.skills.length - 4}</Badge>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="text-xs text-slate-400">Posted {timeAgo(job.postedAt)}</span>
          <Badge
            className={cn(
              job.jobType === "Internship" && "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
              job.jobType === "Contract" && "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
            )}
          >
            {job.jobType}
          </Badge>
        </div>
      </Link>
      <div className="absolute right-4 top-4">
        <SaveButton jobId={job.id} />
      </div>
    </Card>
  );
}
