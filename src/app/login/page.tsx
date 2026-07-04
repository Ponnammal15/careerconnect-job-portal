"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, Sparkles } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers";
import { Logo, buttonClasses } from "@/components/ui";
import { DEMO_CREDENTIALS } from "@/lib/constants";
import { toast } from "sonner";
import type { UserPublic } from "@/lib/data";

function redirectFor(role: string) {
  return role === "admin" ? "/admin" : role === "employer" ? "/employer" : "/dashboard";
}

export default function LoginPage() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api<{ user: UserPublic }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setUser(data.user);
      toast.success(`Welcome back, ${data.user.name.split(" ")[0]}!`);
      const params = new URLSearchParams(window.location.search);
      router.push(params.get("redirect") || redirectFor(data.user.role));
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(type: keyof typeof DEMO_CREDENTIALS) {
    setEmail(DEMO_CREDENTIALS[type].email);
    setPassword(DEMO_CREDENTIALS[type].password);
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      {/* Brand panel */}
      <div className="hidden lg:block">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-purple-700 p-10 text-white">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <Logo className="[&_span]:text-white [&_.text-brand-600]:text-white" />
          <h2 className="mt-10 text-3xl font-bold leading-tight">
            Welcome back to your career command center.
          </h2>
          <p className="mt-4 text-brand-100">
            Sign in to track applications, message recruiters, and unlock AI-powered career tools.
          </p>
          <div className="mt-8 space-y-3">
            {["AI job recommendations", "Real-time application tracking", "Resume analyzer & cover letters"].map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-brand-50">
                <Sparkles className="h-4 w-4" /> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto w-full max-w-md">
        <div className="lg:hidden"><Logo /></div>
        <h1 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white lg:mt-0">Sign in</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          New to CareerConnect?{" "}
          <Link href="/register" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">
            Create an account
          </Link>
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
              <button type="button" className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400">
                Forgot?
              </button>
            </div>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800"
              />
              <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className={buttonClasses("gradient", "w-full")}>
            {loading ? "Signing in..." : (<><LogIn className="h-4 w-4" /> Sign in</>)}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <span className="text-xs text-slate-400">or try a demo account</span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {([
            ["jobseeker", "Job Seeker"],
            ["employer", "Recruiter"],
            ["admin", "Admin"],
          ] as const).map(([type, label]) => (
            <button
              key={type}
              onClick={() => fillDemo(type)}
              className="rounded-xl border border-slate-200 px-2 py-2 text-xs font-medium text-slate-600 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
            >
              {label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">
          Demo password: {DEMO_CREDENTIALS.jobseeker.password} (admin: Admin123!)
        </p>
      </div>
    </div>
  );
}
