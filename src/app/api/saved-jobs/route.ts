import { NextRequest } from "next/server";
import { db } from "@/db";
import { savedJobs } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getCurrentUser, requireRole } from "@/lib/auth";
import { getSavedJobs } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const { user, error } = await requireRole("jobseeker");
  if (error || !user) {
    return Response.json({ error: error?.message ?? "Unauthorized" }, { status: error?.status ?? 401 });
  }
  const items = await getSavedJobs(user.id);
  return Response.json({ items });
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
  await db
    .insert(savedJobs)
    .values({ userId: user.id, jobId })
    .onConflictDoNothing();
  return Response.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const jobId = new URL(req.url).searchParams.get("jobId");
  if (!jobId) {
    return Response.json({ error: "Job ID is required" }, { status: 400 });
  }
  await db
    .delete(savedJobs)
    .where(and(eq(savedJobs.userId, user.id), eq(savedJobs.jobId, jobId)));
  return Response.json({ ok: true });
}
