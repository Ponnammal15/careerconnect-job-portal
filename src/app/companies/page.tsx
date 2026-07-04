import Link from "next/link";
import { Building2, SearchX } from "lucide-react";
import { getCompanies, getIndustryCounts } from "@/lib/data";
import { CompanyCard } from "@/components/company-card";
import { Pagination, EmptyState, buttonClasses } from "@/components/ui";
import { cn } from "@/lib/utils";
import { INDUSTRIES } from "@/lib/constants";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export const dynamic = "force-dynamic";

export default async function CompaniesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const industry = typeof sp.industry === "string" ? sp.industry : undefined;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const page = Number(sp.page ?? 1);

  const [result, industryCounts] = await Promise.all([
    getCompanies({ page, pageSize: 12, industry, q }),
    getIndustryCounts(),
  ]);

  const base = new URLSearchParams();
  if (industry) base.set("industry", industry);
  if (q) base.set("q", q);
  const baseStr = base.toString();
  const createHref = (p: number) => `/companies?${baseStr ? `${baseStr}&` : ""}page=${p}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Explore companies
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Discover {result.total} companies hiring across every major industry.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Industry filter */}
        <aside className="lg:sticky lg:top-20 h-max">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Building2 className="h-4 w-4" /> Industries
            </h2>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              <Link
                href="/companies"
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm transition",
                  !industry ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
                )}
              >
                All industries
              </Link>
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind}
                  href={`/companies?industry=${encodeURIComponent(ind)}`}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-1.5 text-sm transition",
                    industry === ind ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
                  )}
                >
                  <span>{ind}</span>
                  <span className={cn("text-xs", industry === ind ? "text-brand-100" : "text-slate-400")}>
                    {industryCounts[ind] ?? 0}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <div>
          {result.items.length === 0 ? (
            <EmptyState
              icon={<SearchX className="h-10 w-10" />}
              title="No companies found"
              description="Try a different industry or search term."
              action={<Link href="/companies" className={buttonClasses("primary")}>View all</Link>}
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((c) => (
                <CompanyCard key={c.id} company={c} />
              ))}
            </div>
          )}
          <Pagination page={result.page} totalPages={result.totalPages} createHref={createHref} />
        </div>
      </div>
    </div>
  );
}
