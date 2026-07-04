import Link from "next/link";
import { getCompanies } from "@/lib/data";
import { Card, Badge, CompanyLogo, Pagination, buttonClasses } from "@/components/ui";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export const dynamic = "force-dynamic";

export default async function AdminCompaniesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1);
  const result = await getCompanies({ page, pageSize: 15 });
  const createHref = (p: number) => `/admin/companies?page=${p}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Companies</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{result.total} companies on the platform.</p>
      </div>
      <Card className="divide-y divide-slate-100 dark:divide-slate-800">
        {result.items.map((c) => (
          <div key={c.id} className="flex items-center gap-3 p-3">
            <CompanyLogo name={c.name} color={c.logoColor} size={40} />
            <div className="min-w-0 flex-1">
              <Link href={`/companies/${c.slug}`} className="truncate text-sm font-medium text-slate-900 hover:text-brand-600 dark:text-white">{c.name}</Link>
              <p className="truncate text-xs text-slate-500">{c.industry} · {c.companySize} · {c.headquarters}</p>
            </div>
            <Badge>{c.openJobs} jobs</Badge>
          </div>
        ))}
      </Card>
      <Pagination page={result.page} totalPages={result.totalPages} createHref={createHref} />
    </div>
  );
}
