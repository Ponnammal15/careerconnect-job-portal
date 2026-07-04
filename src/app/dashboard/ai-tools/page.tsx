"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Copy,
  FileText,
  Loader2,
  RefreshCw,
  Send,
  Sparkles,
  Target,
  Wand2,
} from "lucide-react";
import { api } from "@/lib/api";
import { Card, Skeleton, buttonClasses, cn } from "@/components/ui";
import { JobCard } from "@/components/job-card";
import { toast } from "sonner";
import type { JobWithCompany } from "@/lib/data";

type Tab = "resume" | "cover" | "interview" | "match" | "chat";

const TABS: { id: Tab; label: string; icon: typeof Bot }[] = [
  { id: "resume", label: "Resume Analyzer", icon: FileText },
  { id: "cover", label: "Cover Letter", icon: Wand2 },
  { id: "interview", label: "Interview Prep", icon: Target },
  { id: "match", label: "Job Matching", icon: Sparkles },
  { id: "chat", label: "Career Coach", icon: Bot },
];

type RecommendedJob = JobWithCompany & { matchScore?: number };

export default function AiToolsPage() {
  const [tab, setTab] = useState<Tab>("resume");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <Sparkles className="h-6 w-6 text-brand-600" /> AI Career Tools
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Supercharge your job search with AI-powered tools.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition",
              tab === t.id
                ? "bg-brand-600 text-white shadow-sm"
                : "border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
            )}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === "resume" && <ResumeAnalyzer />}
      {tab === "cover" && <CoverLetter />}
      {tab === "interview" && <InterviewPrep />}
      {tab === "match" && <JobMatcher />}
      {tab === "chat" && <CareerCoach />}
    </div>
  );
}

function useRecommendedJobs() {
  const [jobs, setJobs] = useState<RecommendedJob[] | null>(null);
  useEffect(() => {
    api<{ items: RecommendedJob[] }>("/api/ai/recommendations")
      .then((d) => setJobs(d.items))
      .catch(() => setJobs([]));
  }, []);
  return jobs;
}

function ScoreRing({ score }: { score: number }) {
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <div className="relative grid h-20 w-20 place-items-center">
      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="34" fill="none" stroke="#e2e8f0" strokeWidth="8" className="dark:stroke-slate-700" />
        <circle cx="40" cy="40" r="34" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(score / 100) * 214} 214`} />
      </svg>
      <span className="absolute text-xl font-bold text-slate-900 dark:text-white">{score}</span>
    </div>
  );
}

function ResumeAnalyzer() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; tips: string[]; metrics: Record<string, number> } | null>(null);

  async function analyze() {
    if (text.trim().length < 50) {
      toast.error("Please paste at least a few sentences of your resume.");
      return;
    }
    setLoading(true);
    try {
      const data = await api<{ score: number; tips: string[]; metrics: Record<string, number> }>("/api/ai/resume-score", {
        method: "POST",
        body: JSON.stringify({ text }),
      });
      setResult(data);
    } catch {
      toast.error("Could not analyze resume");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="p-5">
        <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Paste your resume</h3>
        <textarea
          rows={12}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the full text of your resume here for an instant AI analysis..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
        />
        <button onClick={analyze} disabled={loading} className={buttonClasses("gradient", "mt-3 w-full")}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? "Analyzing..." : "Analyze with AI"}
        </button>
      </Card>
      <Card className="p-5">
        {!result ? (
          <div className="grid h-full place-items-center text-center text-sm text-slate-400">
            Your score and personalized tips will appear here.
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <ScoreRing score={result.score} />
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">ATS Compatibility Score</p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {result.score >= 80 ? "Excellent" : result.score >= 60 ? "Good — room to improve" : "Needs work"}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {Object.entries(result.metrics).map(([k, v]) => (
                <div key={k} className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800">
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{v}</p>
                  <p className="text-[10px] capitalize text-slate-400">{k}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Recommendations</p>
              <ul className="space-y-2">
                {result.tips.map((t, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="text-brand-600">→</span> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

function CoverLetter() {
  const jobs = useRecommendedJobs();
  const [jobId, setJobId] = useState("");
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState("");

  async function generate() {
    if (!jobId) { toast.error("Select a job first"); return; }
    setLoading(true);
    setLetter("");
    try {
      const data = await api<{ letter: string }>("/api/ai/cover-letter", {
        method: "POST",
        body: JSON.stringify({ jobId }),
      });
      setLetter(data.letter);
    } catch {
      toast.error("Could not generate cover letter");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <Card className="h-max space-y-3 p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white">Generate a cover letter</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Pick a job you&apos;re interested in and our AI drafts a tailored letter.</p>
        <select value={jobId} onChange={(e) => setJobId(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800">
          <option value="">Select a recommended job...</option>
          {jobs?.map((j) => <option key={j.id} value={j.id}>{j.title} — {j.company?.name}</option>)}
        </select>
        <button onClick={generate} disabled={loading} className={buttonClasses("gradient", "w-full")}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />} Generate
        </button>
      </Card>
      <Card className="p-5">
        {loading ? (
          <div className="space-y-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-4 w-full" />)}</div>
        ) : letter ? (
          <div>
            <div className="mb-3 flex justify-end">
              <button onClick={() => { navigator.clipboard.writeText(letter); toast.success("Copied to clipboard"); }} className={buttonClasses("outline")}>
                <Copy className="h-4 w-4" /> Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 dark:text-slate-200">{letter}</pre>
          </div>
        ) : (
          <div className="grid h-full place-items-center text-center text-sm text-slate-400">
            Your AI-generated cover letter will appear here.
          </div>
        )}
      </Card>
    </div>
  );
}

function InterviewPrep() {
  const jobs = useRecommendedJobs();
  const [jobId, setJobId] = useState("");
  const [loading, setLoading] = useState(false);
  const [cats, setCats] = useState<{ title: string; questions: string[] }[]>([]);

  async function generate() {
    if (!jobId) { toast.error("Select a job first"); return; }
    setLoading(true);
    setCats([]);
    try {
      const data = await api<{ categories: { title: string; questions: string[] }[] }>("/api/ai/interview-questions", {
        method: "POST",
        body: JSON.stringify({ jobId }),
      });
      setCats(data.categories);
    } catch {
      toast.error("Could not generate questions");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <Card className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
        <select value={jobId} onChange={(e) => setJobId(e.target.value)} className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800">
          <option value="">Select a job to prepare for...</option>
          {jobs?.map((j) => <option key={j.id} value={j.id}>{j.title} — {j.company?.name}</option>)}
        </select>
        <button onClick={generate} disabled={loading} className={buttonClasses("gradient")}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />} Generate questions
        </button>
      </Card>
      {cats.length > 0 && (
        <div className="grid gap-5 md:grid-cols-3">
          {cats.map((c) => (
            <Card key={c.title} className="p-5">
              <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">{c.title}</h3>
              <ol className="space-y-3">
                {c.questions.map((q, i) => (
                  <li key={i} className="text-sm text-slate-600 dark:text-slate-300">
                    <span className="mr-1 font-bold text-brand-600">{i + 1}.</span> {q}
                  </li>
                ))}
              </ol>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function JobMatcher() {
  const jobs = useRecommendedJobs();
  if (!jobs) return <div className="grid gap-5 sm:grid-cols-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-2xl" />)}</div>;
  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-r from-brand-50 to-purple-50 p-4 text-sm text-slate-600 dark:from-brand-950/40 dark:to-purple-950/40 dark:text-slate-300">
        🎯 These roles are ranked by how well they match your profile skills. Apply early to stand out.
      </Card>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((j) => (
          <div key={j.id} className="relative">
            <span className="absolute right-12 top-4 z-10 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              {j.matchScore ?? 0}% match
            </span>
            <JobCard job={j} />
          </div>
        ))}
      </div>
    </div>
  );
}

const SUGGESTIONS = ["Improve my resume", "How to negotiate salary", "Prepare for an interview", "Switch careers"];

function CareerCoach() {
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hi! I'm your AI career coach. Ask me anything about resumes, interviews, salary, cover letters, or career growth. 👋" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send(text: string) {
    const content = text.trim();
    if (!content) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: content }]);
    setLoading(true);
    try {
      const data = await api<{ reply: string }>("/api/ai/chat", { method: "POST", body: JSON.stringify({ message: content }) });
      setMessages((m) => [...m, { role: "bot", text: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "bot", text: "Sorry, I couldn't process that. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="flex h-[70vh] flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.map((m, i) => (
          <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
            <div className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-white", m.role === "bot" ? "bg-gradient-to-br from-brand-500 to-purple-600" : "bg-slate-400")}>
              {m.role === "bot" ? <Bot className="h-4 w-4" /> : "You"}
            </div>
            <div className={cn("max-w-[80%] rounded-2xl px-4 py-2.5 text-sm", m.role === "bot" ? "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100" : "bg-brand-600 text-white")}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-purple-600 text-white"><Bot className="h-4 w-4" /></div>
            <div className="rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800"><Loader2 className="h-4 w-4 animate-spin text-slate-400" /></div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="border-t border-slate-100 p-3 dark:border-slate-800">
        <div className="mb-2 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => send(s)} className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-400">
              {s}
            </button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask your career question..." className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800" />
          <button type="submit" disabled={loading} className={buttonClasses("primary")}><Send className="h-4 w-4" /></button>
        </form>
      </div>
    </Card>
  );
}
