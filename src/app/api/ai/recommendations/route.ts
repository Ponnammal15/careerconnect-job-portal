import { getCurrentUser } from "@/lib/auth";
import { getRecommendedJobs } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const jobs = await getRecommendedJobs(user.id, 8);
  const userSkills = new Set(user.skills ?? []);
  const scored = jobs.map((j) => ({
    ...j,
    matchScore: Math.min(
      99,
      55 + (j.skills ?? []).filter((s) => userSkills.has(s)).length * 9,
    ),
    matchedSkills: (j.skills ?? []).filter((s) => userSkills.has(s)),
  }));
  return Response.json({ items: scored, userSkills: user.skills ?? [] });
}
