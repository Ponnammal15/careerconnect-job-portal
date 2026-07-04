import { NextRequest } from "next/server";
import { db } from "@/db";
import { companies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { user, error } = await requireRole("employer");
  if (error || !user) {
    return Response.json({ error: error?.message ?? "Unauthorized" }, { status: error?.status ?? 401 });
  }
  const [company] = await db.select().from(companies).where(eq(companies.ownerId, user.id));
  return Response.json({ company: company ?? null });
}

export async function PATCH(req: NextRequest) {
  const { user, error } = await requireRole("employer");
  if (error || !user) {
    return Response.json({ error: error?.message ?? "Unauthorized" }, { status: error?.status ?? 401 });
  }
  const [existing] = await db.select().from(companies).where(eq(companies.ownerId, user.id));
  if (!existing) {
    return Response.json({ error: "No company found" }, { status: 404 });
  }
  const body = await req.json();
  const [updated] = await db
    .update(companies)
    .set({
      name: body.name ?? existing.name,
      description: body.description ?? existing.description,
      website: body.website ?? existing.website,
      headquarters: body.headquarters ?? existing.headquarters,
      companySize: body.companySize ?? existing.companySize,
      industry: body.industry ?? existing.industry,
      specialties: Array.isArray(body.specialties) ? body.specialties : existing.specialties,
    })
    .where(eq(companies.id, existing.id))
    .returning();
  return Response.json({ company: updated });
}
