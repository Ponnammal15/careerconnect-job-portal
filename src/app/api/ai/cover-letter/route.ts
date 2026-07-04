import { NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getJobById } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const job = await getJobById(String(body.jobId ?? ""));
  if (!job) {
    return Response.json({ error: "Job not found" }, { status: 404 });
  }

  const company = job.company?.name ?? "your company";
  const topSkills = (job.skills ?? []).slice(0, 4).join(", ");
  const mySkills = (user.skills ?? []).slice(0, 4).join(", ");
  const years = user.experienceYears ?? 2;

  const letter = `Dear Hiring Manager,

I am writing to express my strong interest in the ${job.title} position at ${company}. With ${years}+ years of experience as a ${user.headline ?? "professional"} and a proven track record of delivering impactful results, I am confident that my background makes me an excellent fit for this role.

In my current work I have focused on ${mySkills || "building scalable, user-centric solutions"}, which aligns closely with the ${topSkills} expertise you are seeking. I thrive in collaborative environments and enjoy turning complex problems into elegant, measurable outcomes. I am particularly drawn to ${company} because of its reputation for innovation in ${job.company?.industry ?? "the industry"} and its commitment to building products that matter.

I would welcome the opportunity to discuss how my skills in ${mySkills || "software development"} can contribute to your team's goals. Thank you for considering my application — I look forward to the possibility of speaking with you soon.

Sincerely,
${user.name}`;

  return Response.json({ letter, wordCount: letter.split(/\s+/).length });
}
