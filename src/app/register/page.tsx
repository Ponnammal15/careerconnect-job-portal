"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Briefcase, Check, User, UserPlus } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers";
import { Logo, buttonClasses } from "@/components/ui";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { UserPublic } from "@/lib/data";

function RegisterForm() {
  const { setUser } = useAuth();
  const router = useRouter();
  const search = useSearchParams();
  const initialRole = search.get("role") === "employer" ? "employer" : "jobseeker";

  const [role, setRole] = useState<"jobseeker" | "employer">(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api<{ user: UserPublic }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password, role, companyName: role === "employer" ? companyName : undefined }),
      });
      setUser(data.user);
      toast.success("Account created! Welcome to CareerConnect 🎉");
      router.push(role === "employer" ? "/employer" : "/dashboard");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div className="order-2 hidden lg:order-1 lg:block">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-brand-700 to-brand-600 p-10 text-white">
          <div className="absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <Logo className="[&_span]:text-white [&_.text-brand-600]:text-white" />
          <h2 className="mt-10 text-3xl font-bold leading-tight">
            Join millions advancing their careers on CareerConnect.
          </h2>
          <div className="mt-8 space-y-4">
            {[
              "100% free for job seekers, forever",
              "AI-powered resume & cover letter tools",
              "Apply to jobs in a single click",
              "Employers: post your first job free",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20"><Check className="h-3.5 w-3.5" /></span>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="order-1 mx-auto w-full max-w-md lg:order-2">
        <div className="lg:hidden"><Logo /></div>
        <h1 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white lg:mt-0">Create your account</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Sign in</Link>
        </p>

        {/* Role toggle */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {([
            ["jobseeker", "Job Seeker", User],
            ["employer", "Employer", Briefcase],
          ] as const).map(([value, label, Icon]) => (
            <button
              key={value}
              type="button"
              onClick={() => setRole(value)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition",
                role === value ? "bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-brand-400" : "text-slate-500 dark:text-slate-400",
              )}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <Input label="Full name" value={name} onChange={setName} placeholder="Jane Doe" required />
          <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
          <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="Min. 8 characters" required />
          {role === "employer" && (
            <Input label="Company name" value={companyName} onChange={setCompanyName} placeholder="Acme Inc." required />
          )}
          <button type="submit" disabled={loading} className={buttonClasses("gradient", "w-full")}>
            {loading ? "Creating account..." : (<><UserPlus className="h-4 w-4" /> Create account</>)}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-slate-400">
          By signing up you agree to our Terms & Privacy Policy.
        </p>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800"
      />
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
