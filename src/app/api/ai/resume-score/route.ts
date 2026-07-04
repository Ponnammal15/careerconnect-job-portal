import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const ACTION_VERBS = [
  "led", "built", "designed", "implemented", "launched", "optimized", "created",
  "developed", "managed", "improved", "increased", "reduced", "architected",
  "shipped", "automated", "spearheaded", "drove",
];

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const text = String(body.text ?? "");
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);

  const tips: string[] = [];
  let score = 40;

  // Length
  if (words.length < 150) {
    tips.push("Your resume is quite short — aim for 200-400 words with concrete accomplishments.");
  } else {
    score += 15;
  }

  // Action verbs
  const verbCount = ACTION_VERBS.filter((v) => lower.includes(v)).length;
  if (verbCount < 4) {
    tips.push(`Use more strong action verbs (found ${verbCount}). Start bullets with words like "Led", "Built", "Optimized".`);
  } else {
    score += 15;
  }

  // Quantifiable metrics
  const metrics = (text.match(/\d+%|\$\d|\d+x|\b\d{2,}\b/g) ?? []).length;
  if (metrics < 3) {
    tips.push("Add quantifiable results (e.g. '40%', '$50k', '3x'). Numbers make impact tangible.");
  } else {
    score += 15;
  }

  // Keywords / skills
  const techKeywords = ["react", "python", "node", "sql", "aws", "docker", "typescript", "api", "cloud", "agile"];
  const keywordCount = techKeywords.filter((k) => lower.includes(k)).length;
  if (keywordCount < 3) {
    tips.push("Include more role-relevant technical keywords to pass applicant tracking systems (ATS).");
  } else {
    score += 10;
  }

  // Contact / links
  if (!/https?:\/\//.test(text)) {
    tips.push("Consider adding links to your portfolio, GitHub, or LinkedIn.");
  } else {
    score += 5;
  }

  score = Math.min(98, Math.max(20, score));
  if (tips.length === 0) {
    tips.push("Excellent! Your resume is well-structured with strong verbs and measurable impact.");
  }

  return Response.json({ score, tips, metrics: { words: words.length, verbs: verbCount, numbers: metrics, keywords: keywordCount } });
}
