import { NextRequest } from "next/server";
import { db } from "@/db";
import { jobs, companies } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireRole } from "@/lib/auth";
import { getAdminJobs } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  const sp = new URL(req.url).searchParams;
  const result = await getAdminJobs(
    Number(sp.get("page") ?? 1),
    Number(sp.get("pageSize") ?? 20),
    sp.get("q") ?? undefined,
  );
  return Response.json(result);
}

export async function PATCH(req: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  const body = await req.json();
  const id = String(body.id ?? "");
  if (!id) {
    return Response.json({ error: "Job ID is required" }, { status: 400 });
  }
  const patch: Record<string, unknown> = {};
  if (body.isFeatured !== undefined) patch.isFeatured = Boolean(body.isFeatured);
  if (body.isActive !== undefined) patch.isActive = Boolean(body.isActive);
  if (Object.keys(patch).length === 0) {
    return Response.json({ error: "Nothing to update" }, { status: 400 });
  }
  await db.update(jobs).set(patch).where(eq(jobs.id, id));
  return Response.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) {
    return Response.json({ error: "Job ID is required" }, { status: 400 });
  }
  await db.delete(jobs).where(eq(jobs.id, id));
  await db.update(companies).set({ openJobs: sql`GREATEST(open_jobs - 1, 0)` });
  return Response.json({ ok: true });
}
