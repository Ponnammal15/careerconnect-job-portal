import { NextRequest } from "next/server";
import { db } from "@/db";
import { jobs, applications, notifications } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getCurrentUser, requireRole } from "@/lib/auth";
import { getUserApplications } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role === "jobseeker") {
    const items = await getUserApplications(user.id);
    return Response.json({ items });
  }
  return Response.json({ items: [] });
}

export async function POST(req: NextRequest) {
  const { user, error } = await requireRole("jobseeker");
  if (error || !user) {
    return Response.json({ error: error?.message ?? "Unauthorized" }, { status: error?.status ?? 401 });
  }

  const body = await req.json();
  const jobId = String(body.jobId ?? "");
  if (!jobId) {
    return Response.json({ error: "Job ID is required" }, { status: 400 });
  }

  const [job] = await db.select().from(jobs).where(eq(jobs.id, jobId));
  if (!job) {
    return Response.json({ error: "Job not found" }, { status: 404 });
  }

  const [existing] = await db
    .select()
    .from(applications)
    .where(and(eq(applications.applicantId, user.id), eq(applications.jobId, jobId)));
  if (existing) {
    return Response.json({ error: "You have already applied for this job" }, { status: 409 });
  }

  const [app] = await db
    .insert(applications)
    .values({
      applicantId: user.id,
      jobId,
      coverLetter: body.coverLetter ? String(body.coverLetter) : null,
      resumeUrl: user.resumeUrl ?? null,
      status: "submitted",
    })
    .returning();

  if (job.employerId) {
    await db.insert(notifications).values({
      userId: job.employerId,
      type: "application",
      title: "New Application",
      message: `${user.name} applied for ${job.title}.`,
      link: "/employer/applicants",
      isRead: false,
    });
  }

  return Response.json({ application: app });
}
