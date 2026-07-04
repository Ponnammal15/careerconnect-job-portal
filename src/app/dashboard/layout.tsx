import { AppShell, type NavItem } from "@/components/app-shell";

const nav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/dashboard/applications", label: "Applications", icon: "briefcase" },
  { href: "/dashboard/saved", label: "Saved Jobs", icon: "heart" },
  { href: "/dashboard/messages", label: "Messages", icon: "messages" },
  { href: "/dashboard/notifications", label: "Notifications", icon: "bell" },
  { href: "/dashboard/ai-tools", label: "AI Tools", icon: "sparkles" },
  { href: "/dashboard/resume", label: "Resume Builder", icon: "filetext" },
  { href: "/dashboard/profile", label: "Profile", icon: "user" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell allowedRole="jobseeker" navItems={nav}>
      {children}
    </AppShell>
  );
}