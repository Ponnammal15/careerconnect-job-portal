import { NextRequest } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { publicUser } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return Response.json({ user });
}

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const skills = Array.isArray(body.skills)
    ? body.skills
    : typeof body.skills === "string"
      ? body.skills.split(",").map((s: string) => s.trim()).filter(Boolean)
      : undefined;

  const [updated] = await db
    .update(users)
    .set({
      name: body.name ?? undefined,
      headline: body.headline ?? undefined,
      bio: body.bio ?? undefined,
      location: body.location ?? undefined,
      phone: body.phone ?? undefined,
      experienceYears: body.experienceYears !== undefined ? Number(body.experienceYears) : undefined,
      skills: skills ?? undefined,
      resumeUrl: body.resumeUrl ?? undefined,
      currentTitle: body.currentTitle ?? undefined,
      currentCompany: body.currentCompany ?? undefined,
    })
    .where(eq(users.id, user.id))
    .returning();

  return Response.json({ user: publicUser(updated) });
}
