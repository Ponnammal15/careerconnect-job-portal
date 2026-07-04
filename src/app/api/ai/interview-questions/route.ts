import { NextRequest } from "next/server";
import { getJobById } from "@/lib/data";

export const dynamic = "force-dynamic";

const BEHAVIORAL = [
  "Tell me about a time you faced a significant technical challenge and how you resolved it.",
  "Describe a situation where you had a disagreement with a teammate. How did you handle it?",
  "Walk me through a project you're particularly proud of. What was your impact?",
  "How do you prioritize tasks when everything seems urgent?",
  "Tell me about a time you failed. What did you learn from it?",
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const job = await getJobById(String(body.jobId ?? ""));
  if (!job) {
    return Response.json({ error: "Job not found" }, { status: 404 });
  }

  const skills = job.skills ?? [];
  const technical = skills.slice(0, 5).map(
    (s) => `Explain a recent project where you used ${s}. What trade-offs did you make?`,
  );
  const skillDeep = skills.slice(0, 3).map(
    (s) => `How would you optimize a system bottlenecked by ${s}? Walk me through your approach.`,
  );
  const roleBased = [
    `What attracts you to the ${job.title} role specifically?`,
    `How do you stay current with developments in ${job.category ?? "your field"}?`,
    `Describe how you would approach your first 90 days in this position.`,
  ];

  return Response.json({
    categories: [
      { title: "Technical", questions: [...technical, ...skillDeep] },
      { title: "Behavioral", questions: BEHAVIORAL.slice(0, 3) },
      { title: "Role & Fit", questions: roleBased },
    ],
  });
}
