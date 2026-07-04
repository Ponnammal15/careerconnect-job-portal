import { NextRequest } from "next/server";
import { db } from "@/db";
import { jobs, companies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getJobs } from "@/lib/data";
import { requireRole } from "@/lib/auth";
import { slugify, stringToColor } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = new URL(req.url).searchParams;
  const result = await getJobs({
    q: sp.get("q") ?? undefined,
    category: sp.get("category") ?? undefined,
    workMode: sp.get("workMode") ?? undefined,
    jobType: sp.get("jobType") ?? undefined,
    location: sp.get("location") ?? undefined,
    experience: sp.get("experience") ?? undefined,
    industry: sp.get("industry") ?? undefined,
    salaryMin: sp.get("salaryMin") ?? undefined,
    sort: sp.get("sort") ?? undefined,
    page: Number(sp.get("page") ?? 1),
    pageSize: Number(sp.get("pageSize") ?? 9),
  });
  return Response.json(result);
}

export async function POST(req: NextRequest) {
  const { user, error } = await requireRole("employer");
  if (error || !user) {
    return Response.json({ error: error?.message ?? "Unauthorized" }, { status: error?.status ?? 401 });
  }

  const [company] = await db.select().from(companies).where(eq(companies.ownerId, user.id));
  if (!company) {
    return Response.json({ error: "Create a company profile before posting jobs" }, { status: 400 });
  }

  const body = await req.json();
  const title = String(body.title ?? "").trim();
  if (!title) {
    return Response.json({ error: "Job title is required" }, { status: 400 });
  }

  const [job] = await db
    .insert(jobs)
    .values({
      title,
      companyId: company.id,
      employerId: user.id,
      location: String(body.location ?? "Remote"),
      salaryMin: body.salaryMin ? Number(body.salaryMin) : null,
      salaryMax: body.salaryMax ? Number(body.salaryMax) : null,
      experienceLevel: body.experienceLevel || "Mid",
      skills: Array.isArray(body.skills) ? body.skills.filter(Boolean) : [],
      description: String(body.description ?? ""),
      responsibilities: String(body.responsibilities ?? ""),
      qualifications: String(body.qualifications ?? ""),
      benefits: body.benefits ? String(body.benefits) : null,
      vacancies: Number(body.vacancies ?? 1),
      jobType: body.jobType || "Full-time",
      workMode: body.workMode || "Remote",
      category: body.category || "Software Development",
      deadline: body.deadline ? new Date(body.deadline) : null,
      isFeatured: Boolean(body.isFeatured),
      isActive: true,
    })
    .returning();

  await db
    .update(companies)
    .set({ openJobs: (company.openJobs ?? 0) + 1 })
    .where(eq(companies.id, company.id));

  return Response.json({ job });
}
