import Link from "next/link";
import { CalendarClock, Video } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getInterviewsFor } from "@/lib/data";
import { Card, Badge, EmptyState, buttonClasses } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function EmployerInterviewsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const interviews = await getInterviewsFor(user.id, "employer");
  const upcoming = interviews.filter((i) => i.status === "scheduled");
  const past = interviews.filter((i) => i.status !== "scheduled");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Interviews</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{upcoming.length} upcoming · {past.length} past.</p>
      </div>

      {interviews.length === 0 ? (
        <EmptyState icon={<CalendarClock className="h-10 w-10" />} title="No interviews scheduled" description="Schedule interviews from the Applicants page." action={<Link href="/employer/applicants" className={buttonClasses("primary")}>View applicants</Link>} />
      ) : (
        <div className="space-y-3">
          {interviews.map((iv) => (
            <Card key={iv.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{iv.job?.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{iv.company?.name}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                  <CalendarClock className="h-4 w-4" /> {formatDate(iv.scheduledAt)} · {iv.durationMin}min · {iv.type}
                </p>
                {iv.notes && <p className="mt-1 text-xs text-slate-400">{iv.notes}</p>}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Badge>{iv.status}</Badge>
                {iv.meetingLink && (
                  <a href={iv.meetingLink} target="_blank" rel="noreferrer" className={buttonClasses("outline", "px-3")}><Video className="h-4 w-4" /> Join</a>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
