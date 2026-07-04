import { Suspense } from "react";
import Link from "next/link";
import { SearchX } from "lucide-react";
import { getJobs, getCategoryCounts } from "@/lib/data";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;
import { JobCard } from "@/components/job-card";
import { JobFilters } from "@/components/job-filters";
import { Pagination, EmptyState, buttonClasses, Skeleton } from "@/components/ui";

export const dynamic = "force-dynamic";

function JobsSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-56 w-full rounded-2xl" />
      ))}
    </div>
  );
}

export default async function JobsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const result = await getJobs({
    q: typeof sp.q === "string" ? sp.q : undefined,
    category: typeof sp.category === "string" ? sp.category : undefined,
    workMode: typeof sp.workMode === "string" ? sp.workMode : undefined,
    jobType: typeof sp.jobType === "string" ? sp.jobType : undefined,
    location: typeof sp.location === "string" ? sp.location : undefined,
    experience: typeof sp.experience === "string" ? sp.experience : undefined,
    industry: typeof sp.industry === "string" ? sp.industry : undefined,
    salaryMin: typeof sp.salaryMin === "string" ? sp.salaryMin : undefined,
    sort: typeof sp.sort === "string" ? sp.sort : undefined,
    page: Number(sp.page ?? 1),
    pageSize: 9,
  });
  await getCategoryCounts();

  const base = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (k !== "page" && typeof v === "string" && v) base.set(k, v);
  }
  const baseStr = base.toString();
  const createHref = (p: number) => `/jobs?${baseStr ? `${baseStr}&` : ""}page=${p}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Explore jobs
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Browse {result.total} open positions across top companies. Filter to find your perfect match.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
          <JobFilters resultCount={result.total} />
        </Suspense>

        <div>
          <Suspense fallback={<JobsSkeleton />}>
            {result.items.length === 0 ? (
              <EmptyState
                icon={<SearchX className="h-10 w-10" />}
                title="No jobs found"
                description="Try adjusting your filters or search terms to see more results."
                action={
                  <Link href="/jobs" className={buttonClasses("primary")}>
                    Clear filters
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {result.items.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </Suspense>

          <Pagination page={result.page} totalPages={result.totalPages} createHref={createHref} />
        </div>
      </div>
    </div>
  );
}
