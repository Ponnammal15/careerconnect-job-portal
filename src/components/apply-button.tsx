"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Send, X } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers";
import { buttonClasses } from "@/components/ui";
import { toast } from "sonner";

export function ApplyButton({
  jobId,
  alreadyApplied,
  isOwn = false,
}: {
  jobId: string;
  alreadyApplied: boolean;
  isOwn?: boolean;
}) {
  const { user, refresh } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  if (isOwn) {
    return (
      <span className="inline-flex items-center gap-2 rounded-xl bg-amber-100 px-4 py-2.5 text-sm font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
        This is your posting
      </span>
    );
  }

  if (alreadyApplied) {
    return (
      <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-100 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
        <Check className="h-4 w-4" /> Applied
      </span>
    );
  }

  function startApply() {
    if (!user) {
      toast.info("Please sign in to apply");
      router.push(`/login?redirect=/jobs/${jobId}`);
      return;
    }
    if (user.role !== "jobseeker") {
      toast.error("Only job seeker accounts can apply for jobs");
      return;
    }
    setOpen(true);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api("/api/applications", {
        method: "POST",
        body: JSON.stringify({ jobId, coverLetter: coverLetter.trim() || undefined }),
      });
      toast.success("Application submitted successfully! 🎉");
      setOpen(false);
      await refresh();
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit application");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button onClick={startApply} className={buttonClasses("gradient")}>
        <Send className="h-4 w-4" /> Apply Now
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Apply for this job</h3>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Cover Letter <span className="text-slate-400">(optional)</span>
                </label>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={6}
                  placeholder="Tell the employer why you're a great fit..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-900"
                />
              </div>
              <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                Your profile resume will be attached automatically. Make sure your profile is up to date.
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setOpen(false)} className={buttonClasses("outline")}>
                  Cancel
                </button>
                <button type="submit" disabled={loading} className={buttonClasses("primary")}>
                  {loading ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
