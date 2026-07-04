import { NextRequest } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireRole } from "@/lib/auth";
import { getAdminUsers } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  const sp = new URL(req.url).searchParams;
  const result = await getAdminUsers(
    Number(sp.get("page") ?? 1),
    Number(sp.get("pageSize") ?? 20),
    sp.get("role") ?? undefined,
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
    return Response.json({ error: "User ID is required" }, { status: 400 });
  }
  await db
    .update(users)
    .set({ isBlocked: Boolean(body.isBlocked) })
    .where(eq(users.id, id));
  return Response.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const { error } = await requireRole("admin");
  if (error) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) {
    return Response.json({ error: "User ID is required" }, { status: 400 });
  }
  if (id === "admin") {
    return Response.json({ error: "Cannot delete this way" }, { status: 400 });
  }
  await db.delete(users).where(eq(users.id, id));
  return Response.json({ ok: true });
}
