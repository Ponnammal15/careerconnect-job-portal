import { NextRequest } from "next/server";
import { db } from "@/db";
import { jobs, companies } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { getJobById, incrementJobViews } from "@/lib/data";
import { getCurrentUser, requireRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) {
    return Response.json({ error: "Job not found" }, { status: 404 });
  }
  // Fire-and-forget view increment
  incrementJobViews(id).catch(() => {});
  return Response.json({ job });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { user, error } = await requireRole("employer");
  if (error || !user) {
    return Response.json({ error: error?.message ?? "Unauthorized" }, { status: error?.status ?? 401 });
  }

  const [existing] = await db.select().from(jobs).where(eq(jobs.id, id));
  if (!existing) {
    return Response.json({ error: "Job not found" }, { status: 404 });
  }
  if (existing.employerId !== user.id) {
    return Response.json({ error: "You can only edit your own jobs" }, { status: 403 });
  }

  const body = await req.json();
  const [updated] = await db
    .update(jobs)
    .set({
      title: body.title ?? existing.title,
      location: body.location ?? existing.location,
      salaryMin: body.salaryMin !== undefined ? (body.salaryMin ? Number(body.salaryMin) : null) : existing.salaryMin,
      salaryMax: body.salaryMax !== undefined ? (body.salaryMax ? Number(body.salaryMax) : null) : existing.salaryMax,
      experienceLevel: body.experienceLevel ?? existing.experienceLevel,
      skills: Array.isArray(body.skills) ? body.skills.filter(Boolean) : existing.skills,
      description: body.description ?? existing.description,
      responsibilities: body.responsibilities ?? existing.responsibilities,
      qualifications: body.qualifications ?? existing.qualifications,
      benefits: body.benefits ?? existing.benefits,
      vacancies: body.vacancies !== undefined ? Number(body.vacancies) : existing.vacancies,
      jobType: body.jobType ?? existing.jobType,
      workMode: body.workMode ?? existing.workMode,
      category: body.category ?? existing.category,
      deadline: body.deadline !== undefined ? (body.deadline ? new Date(body.deadline) : null) : existing.deadline,
      isFeatured: body.isFeatured ?? existing.isFeatured,
      isActive: body.isActive ?? existing.isActive,
    })
    .where(eq(jobs.id, id))
    .returning();

  return Response.json({ job: updated });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [existing] = await db.select().from(jobs).where(eq(jobs.id, id));
  if (!existing) {
    return Response.json({ error: "Job not found" }, { status: 404 });
  }

  if (user.role !== "admin" && existing.employerId !== user.id) {
    return Response.json({ error: "You can only delete your own jobs" }, { status: 403 });
  }

  await db.delete(jobs).where(and(eq(jobs.id, id)));
  if (existing.companyId) {
    await db
      .update(companies)
      .set({ openJobs: sql`GREATEST(open_jobs - 1, 0)` })
      .where(eq(companies.id, existing.companyId));
  }

  return Response.json({ ok: true });
}
