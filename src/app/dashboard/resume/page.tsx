"use client";

import { useMemo, useState } from "react";
import { Download, FileText, Sparkles, Upload, Loader2, Copy } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers";
import { Card, buttonClasses, Avatar } from "@/components/ui";
import { toast } from "sonner";

export default function ResumeBuilderPage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [headline, setHeadline] = useState(user?.headline ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [location, setLocation] = useState(user?.location ?? "");
  const [summary, setSummary] = useState(user?.bio ?? "");
  const [skills, setSkills] = useState((user?.skills ?? []).join(", "));
  const [experience, setExperience] = useState("");
  const [education, setEducation] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; tips: string[] } | null>(null);

  const resumeText = useMemo(() => {
    return [
      name, headline, `${email} | ${phone} | ${location}`,
      summary && `\nSUMMARY\n${summary}`,
      skills && `\nSKILLS\n${skills}`,
      experience && `\nEXPERIENCE\n${experience}`,
      education && `\nEDUCATION\n${education}`,
    ].filter(Boolean).join("\n");
  }, [name, headline, email, phone, location, summary, skills, experience, education]);

  async function analyze() {
    setLoading(true);
    try {
      const data = await api<{ score: number; tips: string[] }>("/api/ai/resume-score", {
        method: "POST",
        body: JSON.stringify({ text: resumeText }),
      });
      setResult(data);
      toast.success("Resume analyzed!");
    } catch {
      toast.error("Could not analyze");
    } finally {
      setLoading(false);
    }
  }

  function download() {
    const blob = new Blob([resumeText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name.replace(/\s+/g, "_")}_resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Resume downloaded");
  }

  const inputCls = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
            <FileText className="h-6 w-6 text-brand-600" /> Resume Builder
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Build, preview, and analyze your resume.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={analyze} disabled={loading} className={buttonClasses("gradient")}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Analyze
          </button>
          <button onClick={download} className={buttonClasses("outline")}>
            <Download className="h-4 w-4" /> Download
          </button>
        </div>
      </div>

      {result && (
        <Card className="flex flex-col gap-3 bg-gradient-to-r from-emerald-50 to-brand-50 p-4 dark:from-emerald-950/30 dark:to-brand-950/30 sm:flex-row sm:items-center">
          <div className="text-3xl font-black text-emerald-600">{result.score}</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">
            <span className="font-semibold">ATS score.</span> {result.tips[0]}
          </div>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Inp label="Full name" v={name} set={setName} cls={inputCls} />
            <Inp label="Headline" v={headline} set={setHeadline} cls={inputCls} ph="Senior Developer" />
            <Inp label="Email" v={email} set={setEmail} cls={inputCls} />
            <Inp label="Phone" v={phone} set={setPhone} cls={inputCls} />
            <Inp label="Location" v={location} set={setLocation} cls={inputCls} />
          </div>
          <Area label="Professional summary" v={summary} set={setSummary} cls={inputCls} />
          <Inp label="Skills (comma separated)" v={skills} set={setSkills} cls={inputCls} ph="React, TypeScript, AWS" />
          <Area label="Experience (one role per line)" v={experience} set={setExperience} cls={inputCls} ph={"Senior Dev — Acme (2021-Present)\nDev — Beta (2018-2021)"} />
          <Area label="Education" v={education} set={setEducation} cls={inputCls} ph={"B.Sc. Computer Science — MIT (2018)"} />
        </Card>

        {/* Preview */}
        <Card className="p-8">
          <div className="flex items-center gap-4 border-b border-slate-200 pb-4 dark:border-slate-700">
            <Avatar name={name || "User"} color={user?.avatarColor} size={56} />
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{name || "Your Name"}</h3>
              <p className="text-sm text-brand-600 dark:text-brand-400">{headline || "Your Headline"}</p>
              <p className="mt-0.5 text-xs text-slate-400">{[email, phone, location].filter(Boolean).join(" · ")}</p>
            </div>
          </div>
          {summary && <Section title="Summary" text={summary} />}
          {skills && <Section title="Skills" text={skills} />}
          {experience && <Section title="Experience" text={experience} />}
          {education && <Section title="Education" text={education} />}
          {!summary && !skills && !experience && !education && (
            <p className="mt-6 text-center text-sm text-slate-400">Start filling the form to see your resume preview.</p>
          )}
        </Card>
      </div>
    </div>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-4">
      <h4 className="mb-1 text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">{title}</h4>
      <p className="whitespace-pre-line text-sm text-slate-600 dark:text-slate-300">{text}</p>
    </div>
  );
}

function Inp({ label, v, set, cls, ph }: { label: string; v: string; set: (v: string) => void; cls: string; ph?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <input value={v} onChange={(e) => set(e.target.value)} placeholder={ph} className={cls} />
    </div>
  );
}

function Area({ label, v, set, cls, ph }: { label: string; v: string; set: (v: string) => void; cls: string; ph?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <textarea rows={3} value={v} onChange={(e) => set(e.target.value)} placeholder={ph} className={cls} />
    </div>
  );
}
