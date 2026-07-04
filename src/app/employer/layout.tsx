import { AppShell, type NavItem } from "@/components/app-shell";

const nav: NavItem[] = [
  { href: "/employer", label: "Dashboard", icon: "dashboard" },
  { href: "/employer/jobs", label: "Jobs", icon: "briefcase" },
  { href: "/employer/applicants", label: "Applicants", icon: "users" },
  { href: "/employer/interviews", label: "Interviews", icon: "calendar" },
  { href: "/employer/company", label: "Company", icon: "building" },
  { href: "/employer/messages", label: "Messages", icon: "messages" },
];

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell allowedRole="employer" navItems={nav}>
      {children}
    </AppShell>
  );
}