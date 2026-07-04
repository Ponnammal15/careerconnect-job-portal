import Link from "next/link";
import { SITE } from "@/lib/constants";
import { Logo } from "@/components/ui";

const columns = [
  {
    title: "For Job Seekers",
    links: [
      { label: "Browse Jobs", href: "/jobs" },
      { label: "Browse Companies", href: "/companies" },
      { label: "Career Dashboard", href: "/dashboard" },
      { label: "AI Career Tools", href: "/dashboard/ai-tools" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "For Employers",
    links: [
      { label: "Post a Job", href: "/employer/jobs/new" },
      { label: "Recruiter Dashboard", href: "/employer" },
      { label: "Manage Applicants", href: "/employer/applicants" },
      { label: "Company Profile", href: "/employer/company" },
      { label: "Hiring Plans", href: "/pricing" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "About CareerConnect", href: "/" },
      { label: "How it Works", href: "/#how-it-works" },
      { label: "Featured Companies", href: "/#featured-companies" },
      { label: "Admin Panel", href: "/admin" },
      { label: "Developer Docs", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-slate-600 dark:text-slate-400">
              {SITE.description}
            </p>
            <div className="mt-4 flex gap-3">
              {["𝕏", "in", "GH", "f"].map((s) => (
                <span
                  key={s}
                  className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-slate-600 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-brand-600 dark:hover:text-brand-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-600 dark:hover:text-brand-400">Terms of Service</Link>
            <Link href="#" className="hover:text-brand-600 dark:hover:text-brand-400">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
