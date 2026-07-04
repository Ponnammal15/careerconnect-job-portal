import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

type Rule = { keywords: string[]; reply: string };

const RULES: Rule[] = [
  {
    keywords: ["resume", "cv"],
    reply:
      "A strong resume leads with a concise summary, quantifies achievements (e.g. 'reduced latency by 40%'), and tailors keywords to each job. Try our AI Resume Analyzer in the dashboard to score yours, and keep it to one page early in your career.",
  },
  {
    keywords: ["interview", "interviewing"],
    reply:
      "Interview success = preparation + storytelling. Use the STAR method (Situation, Task, Action, Result) for behavioral questions, research the company, and prepare 2-3 thoughtful questions to ask. Check the AI Interview Question Generator for role-specific practice.",
  },
  {
    keywords: ["salary", "pay", "compensation", "negotiate"],
    reply:
      "Research market ranges using levels.fyi or Glassdoor, then anchor slightly above your target. Never give the first number if possible, and frame your ask around the value you bring. Total compensation (equity, bonus, benefits) matters as much as base.",
  },
  {
    keywords: ["cover letter"],
    reply:
      "Cover letters should be concise (3 short paragraphs), personalized to the role, and highlight one or two achievements with measurable impact. Use our AI Cover Letter Generator in the dashboard to draft a tailored version in seconds.",
  },
  {
    keywords: ["career change", "switch career", "transition"],
    reply:
      "Career changes are very doable. Identify transferable skills, build portfolio projects in your target field, network with people in the role, and reframe your experience to speak the new industry's language. Consider upskilling through certifications or a bootcamp.",
  },
  {
    keywords: ["skill", "learn", "upskill", "study"],
    reply:
      "To stay competitive, pick one in-demand skill (like TypeScript, cloud, or ML) and go deep via project-based learning. Consistency beats intensity — 30 focused minutes daily compounds fast. Browse trending skills on the home page for ideas.",
  },
  {
    keywords: ["remote", "work from home", "wfh"],
    reply:
      "For remote roles, highlight async communication, self-direction, and a reliable setup. Filter jobs by 'Remote' work mode on the Jobs page. Remote-friendly companies value written communication and measurable output.",
  },
  {
    keywords: ["job search", "find job", "looking"],
    reply:
      "An effective job search is a numbers game with quality control: tailor applications, track them in your dashboard, network for referrals (referrals boost response rates 5-10x), and follow up politely. Set a weekly application goal and review your funnel.",
  },
  {
    keywords: ["promotion", "grow", "senior", "advance"],
    reply:
      "To advance, expand your scope before asking for the title: lead projects, mentor others, and own outcomes. Document your impact with metrics, align with your manager on growth criteria, and build visibility across the org.",
  },
];

const FALLBACK =
  "I'm your AI career coach! I can help with resumes, interviews, salary negotiation, cover letters, career transitions, skill development, remote work, and job search strategy. What would you like to explore?";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const message = String(body.message ?? "").toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((k) => message.includes(k))) {
      return Response.json({ reply: rule.reply });
    }
  }
  return Response.json({ reply: FALLBACK });
}
