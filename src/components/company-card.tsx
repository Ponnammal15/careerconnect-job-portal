import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import { Card, CompanyLogo, Badge } from "@/components/ui";
import type { CompanyRow } from "@/lib/data";

export function CompanyCard({ company }: { company: CompanyRow }) {
  return (
    <Card className="group h-full p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/companies/${company.slug}`} className="flex h-full flex-col">
        <div className="flex items-start gap-3">
          <CompanyLogo name={company.name} color={company.logoColor} size={52} />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold text-slate-900 transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
              {company.name}
            </h3>
            <p className="text-xs font-medium text-brand-600 dark:text-brand-400">{company.industry}</p>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 flex-1 text-sm text-slate-500 dark:text-slate-400">
          {company.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge>
            <Building2 className="h-3 w-3" /> {company.companySize}
          </Badge>
          {company.headquarters && (
            <Badge>
              <MapPin className="h-3 w-3" /> {company.headquarters.split(",")[0]}
            </Badge>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">
            {company.openJobs} open {company.openJobs === 1 ? "role" : "roles"}
          </span>
          <span className="text-sm font-medium text-slate-400 transition group-hover:text-brand-600 dark:group-hover:text-brand-400">
            View →
          </span>
        </div>
      </Link>
    </Card>
  );
}
