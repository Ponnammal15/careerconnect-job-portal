import { getCurrentUser } from "@/lib/auth";
import { getEmployerApplications } from "@/lib/data";
import { ApplicantRow } from "@/components/applicant-row";
import { EmptyState, buttonClasses } from "@/components/ui";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function EmployerApplicantsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const applications = await getEmployerApplications(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Applicants</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {applications.length} {applications.length === 1 ? "candidate" : "candidates"} across your jobs.
        </p>
      </div>

      {applications.length === 0 ? (
        <EmptyState title="No applicants yet" description="Promote your jobs to attract more candidates." action={<Link href="/employer/jobs" className={buttonClasses("primary")}>View jobs</Link>} />
      ) : (
        <div className="space-y-3">
          {applications.map((app) => <ApplicantRow key={app.id} app={app} />)}
        </div>
      )}
    </div>
  );
}
