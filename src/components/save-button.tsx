"use client";

import { Bookmark } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useAuth } from "@/components/providers";

export function SaveButton({
  jobId,
  initialSaved = false,
  className,
}: {
  jobId: string;
  initialSaved?: boolean;
  className?: string;
}) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);

  async function toggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error("Please sign in to save jobs");
      return;
    }
    setLoading(true);
    try {
      if (saved) {
        await api(`/api/saved-jobs?jobId=${jobId}`, { method: "DELETE" });
        setSaved(false);
        toast.success("Removed from saved jobs");
      } else {
        await api("/api/saved-jobs", { method: "POST", body: JSON.stringify({ jobId }) });
        setSaved(true);
        toast.success("Job saved");
      }
    } catch {
      toast.error("Could not update saved jobs");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      aria-label={saved ? "Remove from saved" : "Save job"}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-brand-300 hover:text-brand-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-brand-400",
        saved && "border-brand-300 text-brand-600 dark:border-brand-700 dark:text-brand-400",
        className,
      )}
    >
      <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
    </button>
  );
}
