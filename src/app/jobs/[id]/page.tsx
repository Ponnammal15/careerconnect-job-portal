import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  GraduationCap,
  ListChecks,
  MapPin,
  Users,
  Wallet,
} from "lucide-react";
import { db } from "@/db";
import { companies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getJobById, getRelatedJobs, getApplicationStatus, isJobSaved } from "@/lib/data";
import { getCurrentUser } from "@/lib/auth";
import { ApplyButton } from "@/components/apply-button";
import { SaveButton } from "@/components/save-button";
import { JobCard } from "@/components/job-card";
import {
  Card,
  CompanyLogo,
  Badge,
  SectionHeading,
  buttonClasses,
} from "@/components/ui";
import { formatSalaryYearly, timeAgo, formatDate, daysUntilDeadline } from "@/lib/utils";

type SearchParams = Promise<{ id: string }>;

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: SearchParams;
}): Promise<Metadata> {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) return { title: "Job not found" };
  return {
    title: `${job.title} at ${job.company?.name ?? "CareerConnect"}`,
    description: job.description.slice(0, 160),
  };
}

function DetailBlock({
  icon: Icon,
  title,
  content,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  content: string;
}) {
  const lines = content.split("\n").filter(Boolean);
  return (
    <div>
      <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
        <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" /> {title}
      </h3>
      <ul className="space-y-2">
        {lines.map((line, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>{line.replace(/^[•\-]\s*/, "")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function JobDetailPage({
  params,
}: {
  params: SearchParams;
}) {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job || !job.isActive) notFound();

  const user = await getCurrentUser();
  const [related, applied, saved] = await Promise.all([
    getRelatedJobs(job, 3),
    user ? getApplicationStatus(user.id, job.id) : null,
    user ? isJobSaved(user.id, job.id) : false,
  ]);

  const company = job.company;
  const deadlineDays = daysUntilDeadline(job.deadline);
  const isOwn = user?.role === "employer" && job.employerId === user.id;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/jobs" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-600 dark:text-slate-400">
        <ArrowLeft className="h-4 w-4" /> Back to jobs
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Main */}
        <div>
          {/* Header card */}
          <Card className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <CompanyLogo name={company?.name ?? "C"} color={company?.logoColor} size={64} />
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{job.title}</h1>
                  <Link
                    href={company ? `/companies/${company.slug}` : "#"}
                    className="mt-1 inline-flex items-center gap-1 text-brand-600 hover:underline dark:text-brand-400"
                  >
                    <Building2 className="h-4 w-4" /> {company?.name}
                  </Link>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-slate-400" /> {job.location}</span>
                    <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-slate-400" /> {job.workMode}</span>
                    <span className="inline-flex items-center gap-1.5"><Wallet className="h-4 w-4 text-slate-400" /> {formatSalaryYearly(job.salaryMin, job.salaryMax, job.currency)}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-slate-400" /> {timeAgo(job.postedAt)}</span>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <SaveButton jobId={job.id} initialSaved={saved} />
                <ApplyButton jobId={job.id} alreadyApplied={!!applied} isOwn={isOwn} />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Badge>{job.jobType}</Badge>
              <Badge>{job.workMode}</Badge>
              <Badge>{job.experienceLevel} level</Badge>
              <Badge><Users className="h-3 w-3" /> {job.vacancies} vacancies</Badge>
              {job.isFeatured && (
                <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">★ Featured</Badge>
              )}
            </div>
          </Card>

          {/* Description */}
          <div className="mt-6 space-y-8">
            <Card className="p-6">
              <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">About the role</h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {job.description}
              </p>
            </Card>

            <Card className="p-6 space-y-8">
              <DetailBlock icon={ListChecks} title="Responsibilities" content={job.responsibilities} />
              <DetailBlock icon={GraduationCap} title="Qualifications" content={job.qualifications} />
              {job.benefits && <DetailBlock icon={BadgeCheck} title="Benefits" content={job.benefits} />}
            </Card>

            {/* Skills */}
            {job.skills && job.skills.length > 0 && (
              <Card className="p-6">
                <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Skills required</h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <Badge key={s} className="bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300">
                      {s}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <Card className="p-5">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-400">Job overview</h3>
            <dl className="space-y-3 text-sm">
              <Row label="Experience" value={job.experienceLevel ?? "Not specified"} />
              <Row label="Job type" value={job.jobType} />
              <Row label="Work mode" value={job.workMode} />
              <Row label="Vacancies" value={String(job.vacancies)} />
              <Row label="Posted" value={formatDate(job.postedAt)} />
              {job.deadline && (
                <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <dt className="inline-flex items-center gap-1.5 text-slate-500"><CalendarClock className="h-4 w-4" /> Deadline</dt>
                  <dd className={`font-medium ${deadlineDays !== null && deadlineDays < 5 ? "text-rose-600" : "text-slate-700 dark:text-slate-200"}`}>
                    {deadlineDays !== null && deadlineDays < 0 ? "Closed" : formatDate(job.deadline)}
                  </dd>
                </div>
              )}
            </dl>
          </Card>

          {company && (
            <Card className="p-5">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-400">Company</h3>
              <div className="flex items-center gap-3">
                <CompanyLogo name={company.name} color={company.logoColor} size={48} />
                <div>
                  <Link href={`/companies/${company.slug}`} className="font-semibold text-slate-900 hover:text-brand-600 dark:text-white">
                    {company.name}
                  </Link>
                  <p className="text-xs text-slate-500">{company.industry} · {company.companySize}</p>
                </div>
              </div>
              <p className="mt-3 line-clamp-3 text-sm text-slate-500 dark:text-slate-400">{company.description}</p>
              <Link href={`/companies/${company.slug}`} className={`${buttonClasses("outline", "mt-4 w-full")}`}>
                View company
              </Link>
            </Card>
          )}
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <SectionHeading title="Similar opportunities" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-700 dark:text-slate-200">{value}</dd>
    </div>
  );
}
