"use client";
import { JobForm } from "@/components/job-form";
import { SectionHeading } from "@/components/ui";

export default function NewJobPage() {
  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="New posting" title="Post a job" description="Fill in the details to publish your job to thousands of candidates." />
      <JobForm />
    </div>
  );
}
