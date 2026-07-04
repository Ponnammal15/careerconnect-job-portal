import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Building2, CalendarDays, Globe, MapPin, Users } from "lucide-react";
import { getCompanyBySlug, getCompanyJobs } from "@/lib/data";
import { JobCard } from "@/components/job-card";
import { Card, CompanyLogo, Badge, SectionHeading, buttonClasses } from "@/components/ui";

type Params = Promise<{ id: string }>;

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const company = await getCompanyBySlug(id);
  if (!company) return { title: "Company not found" };
  return { title: `${company.name} — Careers & Open Roles`, description: company.description.slice(0, 160) };
}

export default async function CompanyPage({ params }: { params: Params }) {
  const { id } = await params;
  const company = await getCompanyBySlug(id);
  if (!company) notFound();
  const jobs = await getCompanyJobs(company.id, 12);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/companies" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-600 dark:text-slate-400">
        <ArrowLeft className="h-4 w-4" /> Back to companies
      </Link>

      <Card className="overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-brand-600 via-brand-700 to-purple-700" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end">
            <CompanyLogo name={company.name} color={company.logoColor} size={80} className="border-4 border-white shadow-lg dark:border-slate-900" />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{company.name}</h1>
              <p className="text-brand-600 dark:text-brand-400">{company.industry}</p>
            </div>
            {company.website && (
              <a
                href={`https://${company.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("outline")}
              >
                <Globe className="h-4 w-4" /> Visit website
              </a>
            )}
          </div>

          <p className="mt-5 max-w-3xl text-slate-600 dark:text-slate-300">{company.description}</p>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
            {company.headquarters && (
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-slate-400" /> {company.headquarters}</span>
            )}
            <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-slate-400" /> {company.companySize} employees</span>
            {company.foundedYear && (
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-slate-400" /> Founded {company.foundedYear}</span>
            )}
            <span className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4 text-slate-400" /> {company.openJobs} open roles</span>
          </div>

          {company.specialties && company.specialties.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {company.specialties.map((s) => (
                <Badge key={s} className="bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300">{s}</Badge>
              ))}
            </div>
          )}
        </div>
      </Card>

      <section className="mt-10">
        <SectionHeading
          title={`Open positions at ${company.name}`}
          description={`${jobs.length} ${jobs.length === 1 ? "role" : "roles"} currently hiring.`}
        />
        {jobs.length === 0 ? (
          <Card className="p-10 text-center text-slate-500 dark:text-slate-400">
            No open positions right now. Check back soon!
          </Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
