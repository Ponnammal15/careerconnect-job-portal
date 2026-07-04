"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { api } from "@/lib/api";
import { Card, EmptyState, buttonClasses, Skeleton } from "@/components/ui";
import { cn, timeAgo } from "@/lib/utils";
import { toast } from "sonner";

type Notif = {
  id: string;
  type: string;
  title: string;
  message: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
};

const ICONS: Record<string, string> = {
  application: "📋",
  interview: "📅",
  job: "💼",
  message: "✉️",
  system: "🔔",
};

export default function NotificationsPage() {
  const [items, setItems] = useState<Notif[] | null>(null);

  useEffect(() => {
    api<{ items: Notif[] }>("/api/notifications")
      .then((d) => setItems(d.items))
      .catch(() => setItems([]));
  }, []);

  async function markAllRead() {
    try {
      await api("/api/notifications?all=true", { method: "PATCH" });
      setItems((prev) => prev?.map((n) => ({ ...n, isRead: true })) ?? null);
      toast.success("All notifications marked as read");
    } catch {
      toast.error("Could not update notifications");
    }
  }

  async function markRead(n: Notif) {
    if (n.isRead) return;
    await api(`/api/notifications?id=${n.id}`, { method: "PATCH" }).catch(() => {});
    setItems((prev) => prev?.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)) ?? null);
  }

  const unread = items?.filter((n) => !n.isRead).length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notifications</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {unread > 0 ? `${unread} unread notification${unread === 1 ? "" : "s"}` : "You're all caught up!"}
          </p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className={buttonClasses("outline")}>
            <CheckCheck className="h-4 w-4" /> Mark all read
          </button>
        )}
      </div>

      {!items ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 w-full rounded-2xl" />)}
        </div>
      ) : items.length === 0 ? (
        <EmptyState icon={<Bell className="h-10 w-10" />} title="No notifications" description="You'll be notified about applications, interviews, and messages here." />
      ) : (
        <div className="space-y-2">
          {items.map((n) => {
            const content = (
              <Card className={cn("flex items-start gap-3 p-4 transition", !n.isRead && "border-brand-200 bg-brand-50/40 dark:border-brand-900 dark:bg-brand-950/20")}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg dark:bg-slate-800">
                  {ICONS[n.type] ?? "🔔"}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900 dark:text-white">{n.title}</p>
                    <span className="shrink-0 text-xs text-slate-400">{timeAgo(n.createdAt)}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{n.message}</p>
                </div>
                {!n.isRead && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />}
              </Card>
            );
            return n.link ? (
              <Link key={n.id} href={n.link} onClick={() => markRead(n)}>{content}</Link>
            ) : (
              <div key={n.id} onClick={() => markRead(n)}>{content}</div>
            );
          })}
        </div>
      )}
    </div>
  );
}
