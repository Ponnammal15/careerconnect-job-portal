"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers";
import { Card, buttonClasses, Skeleton, Avatar } from "@/components/ui";
import { toast } from "sonner";
import type { UserPublic } from "@/lib/data";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Partial<UserPublic>>({});

  const current = { ...user, ...form } as UserPublic;

  function set<K extends keyof UserPublic>(key: K, value: UserPublic[K]) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const data = await api<{ user: UserPublic }>("/api/user", {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      setUser(data.user);
      setForm({});
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save profile");
    } finally {
      setSaving(false);
    }
  }

  if (!user) {
    return <Skeleton className="h-96 w-full rounded-2xl" />;
  }

  const skillsStr = Array.isArray(form.skills) ? form.skills.join(", ") : (form.skills === undefined ? (user.skills ?? []).join(", ") : String(form.skills));

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Profile</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Keep your profile updated to improve job matches.
          </p>
        </div>
        <button type="submit" disabled={saving || Object.keys(form).length === 0} className={buttonClasses("primary")}>
          <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save changes"}
        </button>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-4">
          <Avatar name={current.name} color={current.avatarColor} size={64} />
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">{current.name}</p>
            <p className="text-sm text-brand-600 dark:text-brand-400">{current.headline || "Add a headline"}</p>
          </div>
        </div>
      </Card>

      <Card className="space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <input className={inputCls} value={current.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Headline">
            <input className={inputCls} placeholder="e.g. Senior Frontend Developer" value={current.headline ?? ""} onChange={(e) => set("headline", e.target.value)} />
          </Field>
          <Field label="Location">
            <input className={inputCls} placeholder="City, Country" value={current.location ?? ""} onChange={(e) => set("location", e.target.value)} />
          </Field>
          <Field label="Phone">
            <input className={inputCls} value={current.phone ?? ""} onChange={(e) => set("phone", e.target.value)} />
          </Field>
          <Field label="Current title">
            <input className={inputCls} value={current.currentTitle ?? ""} onChange={(e) => set("currentTitle", e.target.value)} />
          </Field>
          <Field label="Years of experience">
            <input type="number" min={0} className={inputCls} value={current.experienceYears ?? 0} onChange={(e) => set("experienceYears", Number(e.target.value) as UserPublic["experienceYears"])} />
          </Field>
        </div>
        <Field label="Professional bio">
          <textarea rows={4} className={inputCls} placeholder="Tell employers about yourself..." value={current.bio ?? ""} onChange={(e) => set("bio", e.target.value)} />
        </Field>
        <Field label="Skills (comma separated)">
          <input className={inputCls} placeholder="React, TypeScript, Node.js" value={skillsStr} onChange={(e) => set("skills", e.target.value.split(",").map((s) => s.trim())) as void} />
        </Field>
        <Field label="Resume URL">
          <input className={inputCls} placeholder="https://..." value={current.resumeUrl ?? ""} onChange={(e) => set("resumeUrl", e.target.value)} />
        </Field>
      </Card>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      {children}
    </div>
  );
}
