import { AppShell, type NavItem } from "@/components/app-shell";

const nav: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/users", label: "Users", icon: "users" },
  { href: "/admin/jobs", label: "Jobs", icon: "briefcase" },
  { href: "/admin/companies", label: "Companies", icon: "building" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell allowedRole="admin" navItems={nav}>
      {children}
    </AppShell>
  );
}