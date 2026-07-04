"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut,
  LayoutDashboard,
  Users,
  Briefcase,
  Building2,
  Heart,
  MessageSquare,
  Bell,
  Sparkles,
  FileText,
  User,
  CalendarClock,
  BarChart3,
} from "lucide-react";

import { useAuth } from "@/components/providers";
import { api } from "@/lib/api";
import { Avatar, Logo, Spinner } from "@/components/ui";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export type NavItem = {
  href: string;
  label: string;
  icon: string;
};

const icons = {
  dashboard: LayoutDashboard,
  users: Users,
  briefcase: Briefcase,
  building: Building2,
  heart: Heart,
  messages: MessageSquare,
  bell: Bell,
  sparkles: Sparkles,
  filetext: FileText,
  user: User,
  calendar: CalendarClock,
  chart: BarChart3,
};

export function AppShell({
  allowedRole,
  navItems,
  children,
}: {
  allowedRole: "jobseeker" | "employer" | "admin";
  navItems: NavItem[];
  children: ReactNode;
}) {
  const { user, loading, refresh } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace(`/login?redirect=${pathname}`);
      return;
    }

    if (user.role !== allowedRole) {
      const destination =
        user.role === "admin"
          ? "/admin"
          : user.role === "employer"
            ? "/employer"
            : "/dashboard";

      router.replace(destination);
    }
  }, [user, loading, allowedRole, pathname, router]);

  async function logout() {
    try {
      await api("/api/auth/logout", {
        method: "POST",
      });

      await refresh();
      toast.success("Signed out");
      router.push("/");
    } catch {
      toast.error("Failed to sign out");
    }
  }

  if (loading || !user || user.role !== allowedRole) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  const NavList = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navItems.map((item) => {
        const Icon =
          icons[item.icon as keyof typeof icons] ?? LayoutDashboard;

        const active =
          pathname === item.href ||
          (item.href !== `/${allowedRole}` &&
            pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
              mobile
                ? "border border-slate-200 dark:border-slate-700"
                : "",
              active
                ? "bg-brand-600 text-white shadow-sm shadow-brand-600/30"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-20 space-y-4">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
              <Avatar
                name={user.name}
                color={user.avatarColor}
                size={40}
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {user.name}
                </p>

                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {user.headline || user.email}
                </p>
              </div>
            </div>

            <nav className="space-y-1">
              <NavList />
            </nav>

            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign out</span>
            </button>

            <div className="lg:hidden">
              <Logo />
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="mb-4 flex gap-2 overflow-x-auto no-scrollbar lg:hidden">
            <NavList mobile />
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}