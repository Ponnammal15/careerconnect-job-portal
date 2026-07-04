import { NextRequest } from "next/server";
import { db } from "@/db";
import { applications, jobs, notifications } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { user, error } = await requireRole("employer");
  if (error || !user) {
    return Response.json({ error: error?.message ?? "Unauthorized" }, { status: error?.status ?? 401 });
  }

  const [app] = await db
    .select({ app: applications, job: jobs })
    .from(applications)
    .leftJoin(jobs, eq(applications.jobId, jobs.id))
    .where(eq(applications.id, id));
  if (!app?.app) {
    return Response.json({ error: "Application not found" }, { status: 404 });
  }
  if (app.job?.employerId !== user.id) {
    return Response.json({ error: "Not authorized" }, { status: 403 });
  }

  const body = await req.json();
  const status = String(body.status ?? app.app.status) as
    | "submitted"
    | "reviewed"
    | "shortlisted"
    | "interview"
    | "rejected"
    | "hired";
  const [updated] = await db
    .update(applications)
    .set({ status, rating: body.rating !== undefined ? Number(body.rating) : app.app.rating, updatedAt: new Date() })
    .where(eq(applications.id, id))
    .returning();

  // Notify the applicant about the status change
  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
  await db.insert(notifications).values({
    userId: app.app.applicantId,
    type: "application",
    title: "Application Update",
    message: `Your application for ${app.job?.title ?? "a job"} was moved to ${statusLabel}.`,
    link: "/dashboard/applications",
    isRead: false,
  });

  return Response.json({ application: updated });
}
