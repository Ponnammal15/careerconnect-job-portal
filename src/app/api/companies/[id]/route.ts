import { NextRequest } from "next/server";
import { getCompanyBySlug, getCompanyById, getCompanyJobs } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const company = (await getCompanyBySlug(id)) ?? (await getCompanyById(id));
  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }
  const jobs = await getCompanyJobs(company.id, 12);
  return Response.json({ company, jobs });
}
