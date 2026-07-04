import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  FileText,
  Bot,
  Target,
} from "lucide-react";
import {
  getStats,
  getFeaturedCompanies,
  getAllCompaniesFlat,
  getLatestJobs,
  getFeaturedJobs,
  getCategoryCounts,
  getSkillCounts,
} from "@/lib/data";
import { JobCard } from "@/components/job-card";
import { CompanyCard } from "@/components/company-card";
import { CompanyLogo, buttonClasses, SectionHeading } from "@/components/ui";
import { CATEGORIES, TRENDING_SKILLS } from "@/lib/constants";

export const dynamic = "force-dynamic";

const CATEGORY_META: Record<string, { icon: string; color: string }> = {
  "Software Development": { icon: "💻", color: "from-blue-500 to-indigo-500" },
  "Data & AI": { icon: "🤖", color: "from-purple-500 to-pink-500" },
  Design: { icon: "🎨", color: "from-pink-500 to-rose-500" },
  "DevOps & Cloud": { icon: "☁️", color: "from-sky-500 to-cyan-500" },
  Product: { icon: "📊", color: "from-emerald-500 to-teal-500" },
  Marketing: { icon: "📣", color: "from-orange-500 to-amber-500" },
  "Finance & Banking": { icon: "🏦", color: "from-green-500 to-emerald-500" },
  Healthcare: { icon: "🩺", color: "from-red-500 to-rose-500" },
  "Customer Support": { icon: "🎧", color: "from-violet-500 to-purple-500" },
  Security: { icon: "🛡️", color: "from-slate-500 to-slate-700" },
};

export default async function HomePage() {
  const [stats, featuredCompanies, allCompanies, latestJobs, featuredJobs, categoryCounts, skillCounts] =
    await Promise.all([
      getStats(),
      getFeaturedCompanies(8),
      getAllCompaniesFlat(),
      getLatestJobs(6),
      getFeaturedJobs(3),
      getCategoryCounts(),
      getSkillCounts(14),
    ]);

  const totalCategoryJobs = Object.values(categoryCounts).reduce((a, b) => a + b, 0);

  return (
    <>
      {/* ----------------------------- Hero ----------------------------- */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-900 dark:bg-brand-950/50 dark:text-brand-300">
              <Sparkles className="h-3.5 w-3.5" /> AI-Powered Career Platform
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Find your dream job or{" "}
              <span className="text-gradient">hire top talent</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              {`${stats.jobs.toLocaleString()}+ live opportunities`} across {stats.companies}+ companies.
              Smart matching, AI resume tools, and real-time applications — all in one place.
            </p>

            <form action="/jobs" className="mx-auto mt-8 max-w-2xl">
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/5 sm:flex-row dark:border-slate-700 dark:bg-slate-900">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    name="q"
                    placeholder="Job title, keyword, or skill"
                    className="w-full rounded-xl border-0 bg-transparent py-3 pl-11 pr-3 text-sm outline-none placeholder:text-slate-400 dark:text-white"
                  />
                </div>
                <div className="relative flex-1 border-t border-slate-100 sm:border-l sm:border-t-0 dark:border-slate-800">
                  <Briefcase className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    name="location"
                    placeholder="Location or Remote"
                    className="w-full rounded-xl border-0 bg-transparent py-3 pl-11 pr-3 text-sm outline-none placeholder:text-slate-400 dark:text-white"
                  />
                </div>
                <button type="submit" className={buttonClasses("gradient", "sm:px-8")}>
                  Search
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-slate-400">Trending:</span>
              {["React Developer", "Data Scientist", "Remote", "DevOps"].map((t) => (
                <Link
                  key={t}
                  href={`/jobs?q=${encodeURIComponent(t)}`}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-brand-400"
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { label: "Active Jobs", value: stats.jobs, icon: Briefcase },
              { label: "Companies", value: stats.companies, icon: Building2 },
              { label: "Job Seekers", value: stats.users, icon: Users },
              { label: "Applications", value: stats.applications, icon: TrendingUp },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {s.value.toLocaleString()}+
                </div>
                <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------- Company logos carousel ------------------- */}
      <section className="border-b border-slate-200 py-10 dark:border-slate-800">
        <p className="mb-6 text-center text-sm font-medium uppercase tracking-wide text-slate-400">
          Trusted by leading companies hiring now
        </p>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee gap-8 px-4">
            {[...allCompanies, ...allCompanies].map((c, i) => (
              <div key={`${c.id}-${i}`} className="flex items-center gap-2.5 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
                <CompanyLogo name={c.name} color={c.logoColor} size={36} />
                <span className="whitespace-nowrap text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Categories ------------------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore"
          title="Browse by category"
          description="Discover opportunities tailored to your field across the most in-demand industries."
          action={
            <Link href="/jobs" className={buttonClasses("outline")}>
              All jobs <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const count = categoryCounts[cat.name] ?? 0;
            const meta = CATEGORY_META[cat.name];
            return (
              <Link
                key={cat.name}
                href={`/jobs?category=${encodeURIComponent(cat.name)}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className={`mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${meta?.color ?? "from-brand-500 to-purple-500"} text-2xl`}>
                  {cat.icon}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{cat.name}</h3>
                <p className="mt-0.5 text-xs text-slate-400">
                  {count > 0 ? `${count} jobs` : "Explore"}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* --------------------------- Featured jobs ---------------------- */}
      {featuredJobs.length > 0 && (
        <section className="bg-white py-16 dark:bg-slate-900/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="⭐ Hand-picked"
              title="Featured opportunities"
              description="Premium roles from top employers, refreshed daily."
              action={
                <Link href="/jobs" className={buttonClasses("outline")}>
                  View all <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...featuredJobs, ...latestJobs.slice(0, 3 - featuredJobs.length)].slice(0, 3).map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* --------------------------- How it works ----------------------- */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple process"
          title="How CareerConnect works"
          description="From profile to paycheck in three straightforward steps."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: FileText, title: "Create your profile", desc: "Build a standout profile and upload your resume in minutes." },
            { icon: Target, title: "Get matched", desc: "Our AI recommends jobs that fit your skills and goals." },
            { icon: Zap, title: "Apply & track", desc: "Apply with one click and track every application in real time." },
          ].map((step, i) => (
            <div key={step.title} className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <span className="absolute right-5 top-5 text-5xl font-black text-slate-100 dark:text-slate-800">
                {i + 1}
              </span>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600/10 text-brand-600 dark:text-brand-400">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------ Featured companies -------------------- */}
      <section id="featured-companies" className="bg-white py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Top employers"
            title="Featured companies"
            description="Explore cultures, open roles, and teams at industry-leading companies."
            action={
              <Link href="/companies" className={buttonClasses("outline")}>
                All companies <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCompanies.map((c) => (
              <CompanyCard key={c.id} company={c} />
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Latest jobs ------------------------ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Fresh listings"
          title="Recently posted jobs"
          description="The newest opportunities added by recruiters."
          action={
            <Link href="/jobs" className={buttonClasses("outline")}>
              Browse all jobs <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* ------------------------ Trending skills ----------------------- */}
      <section className="bg-white py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="In demand"
            title="Trending skills"
            description="The skills employers are searching for right now."
          />
          <div className="flex flex-wrap gap-3">
            {[...TRENDING_SKILLS, ...skillCounts.map((s) => s.skill)]
              .filter((v, i, a) => a.indexOf(v) === i)
              .slice(0, 20)
              .map((skill) => (
                <Link
                  key={skill}
                  href={`/jobs?q=${encodeURIComponent(skill)}`}
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-brand-950/40"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  {skill}
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* ------------------------- AI tools banner ---------------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-purple-700 p-8 sm:p-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                <Bot className="h-4 w-4" /> AI Career Suite
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                Let AI accelerate your job search
              </h2>
              <p className="mt-4 text-brand-100">
                Resume scoring, smart job matching, instant cover letters, interview prep, and a 24/7
                career coach — all built in.
              </p>
              <Link href="/dashboard/ai-tools" className={buttonClasses("secondary", "mt-6")}>
                Try AI Tools <Sparkles className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: FileText, label: "Resume Analyzer" },
                { icon: Target, label: "Job Matching" },
                { icon: Sparkles, label: "Cover Letters" },
                { icon: Bot, label: "Career Chatbot" },
              ].map((f) => (
                <div key={f.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <f.icon className="h-6 w-6 text-white" />
                  <p className="mt-2 text-sm font-semibold text-white">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- Employer CTA ----------------------- */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <Briefcase className="h-8 w-8 text-brand-600" />
            <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Hiring? Post your first job free</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Reach {stats.users.toLocaleString()}+ qualified candidates, manage applicants, and schedule
              interviews — all from one recruiter dashboard.
            </p>
            <Link href="/register?role=employer" className={buttonClasses("primary", "mt-6")}>
              Post a Job <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <Users className="h-8 w-8 text-purple-600" />
            <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Looking for work? Get matched fast</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Create a free profile, get AI-powered recommendations, and apply to {stats.jobs.toLocaleString()}+
              roles in seconds.
            </p>
            <Link href="/register" className={buttonClasses("gradient", "mt-6")}>
              Create Free Account <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
