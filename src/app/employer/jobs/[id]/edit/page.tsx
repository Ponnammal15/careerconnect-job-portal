import { notFound, redirect } from "next/navigation";
import { getJobById } from "@/lib/data";
import { getCurrentUser } from "@/lib/auth";
import { JobForm } from "@/components/job-form";
import { SectionHeading } from "@/components/ui";

type Params = Promise<{ id: string }>;

export const dynamic = "force-dynamic";

export default async function EditJobPage({ params }: { params: Params }) {
  const { id } = await params;
  const [user, job] = await Promise.all([getCurrentUser(), getJobById(id)]);
  if (!job) notFound();
  if (!user || job.employerId !== user.id) redirect("/employer/jobs");
  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Edit posting" title={job.title} description="Update your job details." />
      <JobForm job={job} />
    </div>
  );
}
