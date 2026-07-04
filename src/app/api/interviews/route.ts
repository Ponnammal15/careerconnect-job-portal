import { NextRequest } from "next/server";
import { db } from "@/db";
import { interviews, applications, jobs, notifications } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getInterviewsFor } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const role = user.role === "employer" ? "employer" : "candidate";
  const items = await getInterviewsFor(user.id, role);
  return Response.json({ items });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "employer") {
    return Response.json({ error: "Employer access required" }, { status: 403 });
  }
  const body = await req.json();
  const applicationId = String(body.applicationId ?? "");
  const [app] = await db
    .select({ app: applications, job: jobs })
    .from(applications)
    .leftJoin(jobs, eq(applications.jobId, jobs.id))
    .where(eq(applications.id, applicationId));
  if (!app?.app) {
    return Response.json({ error: "Application not found" }, { status: 404 });
  }
  if (app.job?.employerId !== user.id) {
    return Response.json({ error: "Not authorized" }, { status: 403 });
  }

  const [iv] = await db
    .insert(interviews)
    .values({
      applicationId,
      candidateId: app.app.applicantId,
      employerId: user.id,
      scheduledAt: new Date(body.scheduledAt),
      durationMin: Number(body.durationMin ?? 45),
      type: body.type || "online",
      meetingLink: body.meetingLink || null,
      location: body.location || null,
      notes: body.notes || null,
      status: "scheduled",
    })
    .returning();

  // Update application status + notify candidate
  await db
    .update(applications)
    .set({ status: "interview", updatedAt: new Date() })
    .where(eq(applications.id, applicationId));
  await db.insert(notifications).values({
    userId: app.app.applicantId,
    type: "interview",
    title: "Interview Scheduled",
    message: `Your interview for ${app.job?.title ?? "a role"} has been scheduled.`,
    link: "/dashboard/applications",
    isRead: false,
  });

  return Response.json({ interview: iv });
}
