import "server-only";
import { db } from "@/db";
import {
  jobs,
  companies,
  users,
  applications,
  savedJobs,
  notifications,
  interviews,
  payments,
  messages,
} from "@/db/schema";
import { eq, and, ilike, desc, count, sql, gte, or, asc } from "drizzle-orm";

/* ----------------------------- Types ----------------------------- */
export type UserPublic = Omit<(typeof users)["$inferSelect"], "password">;
export type JobRow = (typeof jobs)["$inferSelect"];
export type CompanyRow = (typeof companies)["$inferSelect"];
export type JobWithCompany = JobRow & { company: CompanyRow | null };
export type ApplicationWithJob = (typeof applications)["$inferSelect"] & {
  job: JobRow | null;
  company: CompanyRow | null;
};
export type ApplicationWithApplicant = (typeof applications)["$inferSelect"] & {
  applicant: UserPublic | null;
  job: JobRow | null;
};
export type SavedJobWithJob = (typeof savedJobs)["$inferSelect"] & {
  job: JobWithCompany | null;
};

export function publicUser(u: (typeof users)["$inferSelect"]): UserPublic {
  const { password: _pw, ...rest } = u;
  return rest;
}

/* ----------------------------- Stats ----------------------------- */
export async function getStats() {
  const [jobCount] = await db.select({ c: count() }).from(jobs).where(eq(jobs.isActive, true));
  const [companyCount] = await db.select({ c: count() }).from(companies);
  const [userCount] = await db
    .select({ c: count() })
    .from(users)
    .where(eq(users.role, "jobseeker"));
  const [appCount] = await db.select({ c: count() }).from(applications);
  return {
    jobs: Number(jobCount?.c ?? 0),
    companies: Number(companyCount?.c ?? 0),
    users: Number(userCount?.c ?? 0),
    applications: Number(appCount?.c ?? 0),
  };
}

/* ----------------------------- Jobs ------------------------------ */
const jobWithCompanySelect = { job: jobs, company: companies } as const;

function mapJobRows(
  rows: { job: typeof jobs.$inferSelect; company: typeof companies.$inferSelect | null }[],
): JobWithCompany[] {
  return rows.map((r) => ({ ...r.job, company: r.company }));
}

export async function getLatestJobs(limit = 8): Promise<JobWithCompany[]> {
  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(eq(jobs.isActive, true))
    .orderBy(desc(jobs.postedAt))
    .limit(limit);
  return mapJobRows(rows);
}

export async function getFeaturedJobs(limit = 6): Promise<JobWithCompany[]> {
  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(and(eq(jobs.isActive, true), eq(jobs.isFeatured, true)))
    .orderBy(desc(jobs.postedAt))
    .limit(limit);
  return mapJobRows(rows);
}

export type JobFilters = {
  q?: string;
  category?: string;
  workMode?: string;
  jobType?: string;
  location?: string;
  experience?: string;
  industry?: string;
  salaryMin?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
};

export async function getJobs(filters: JobFilters = {}) {
  const {
    q,
    category,
    workMode,
    jobType,
    location,
    experience,
    salaryMin,
    sort,
    page = 1,
    pageSize = 9,
  } = filters;

  const conditions = [eq(jobs.isActive, true)];
  if (q) conditions.push(ilike(jobs.title, `%${q}%`));
  if (category && category !== "all") conditions.push(eq(jobs.category, category));
  if (workMode && workMode !== "all") conditions.push(eq(jobs.workMode, workMode as never));
  if (jobType && jobType !== "all") conditions.push(eq(jobs.jobType, jobType as never));
  if (experience && experience !== "all") conditions.push(eq(jobs.experienceLevel, experience));
  if (location) conditions.push(ilike(jobs.location, `%${location}%`));
  if (salaryMin) conditions.push(gte(jobs.salaryMax, Number(salaryMin)));
  if (filters.industry && filters.industry !== "all") {
    conditions.push(sql`${jobs.companyId} IN (SELECT id FROM ${companies} WHERE industry = ${filters.industry})`);
  }

  const where = and(...conditions);

  const orderBy =
    sort === "salary"
      ? [desc(jobs.isFeatured), desc(jobs.salaryMax)]
      : sort === "oldest"
        ? [asc(jobs.postedAt)]
        : [desc(jobs.isFeatured), desc(jobs.postedAt)];

  const [totalRow] = await db.select({ c: count() }).from(jobs).where(where);
  const total = Number(totalRow?.c ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);

  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(where)
    .orderBy(...orderBy)
    .limit(pageSize)
    .offset((current - 1) * pageSize);

  return { items: mapJobRows(rows), total, page: current, pageSize, totalPages };
}

export async function getRelatedJobs(job: JobRow, limit = 4): Promise<JobWithCompany[]> {
  if (!job.category) {
    const rows = await db
      .select(jobWithCompanySelect)
      .from(jobs)
      .leftJoin(companies, eq(jobs.companyId, companies.id))
      .where(and(eq(jobs.isActive, true), sql`${jobs.id} <> ${job.id}`))
      .orderBy(desc(jobs.postedAt))
      .limit(limit);
    return mapJobRows(rows);
  }
  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(and(eq(jobs.isActive, true), eq(jobs.category, job.category), sql`${jobs.id} <> ${job.id}`))
    .orderBy(desc(jobs.postedAt))
    .limit(limit);
  return mapJobRows(rows);
}

export async function getJobById(id: string): Promise<JobWithCompany | null> {
  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(eq(jobs.id, id))
    .limit(1);
  if (rows.length === 0) return null;
  return { ...rows[0].job, company: rows[0].company };
}

export async function incrementJobViews(id: string) {
  await db
    .update(jobs)
    .set({ views: sql`${jobs.views} + 1` })
    .where(eq(jobs.id, id));
}

/* --------------------------- Companies --------------------------- */
export async function getFeaturedCompanies(limit = 8): Promise<CompanyRow[]> {
  return db
    .select()
    .from(companies)
    .orderBy(desc(companies.openJobs), desc(companies.createdAt))
    .limit(limit);
}

export async function getCompanies(opts: { page?: number; pageSize?: number; industry?: string; q?: string } = {}) {
  const { page = 1, pageSize = 12, industry, q } = opts;
  const conditions = [];
  if (industry && industry !== "all") conditions.push(eq(companies.industry, industry));
  if (q) conditions.push(or(ilike(companies.name, `%${q}%`), ilike(companies.description, `%${q}%`)));
  const where = conditions.length ? and(...conditions) : undefined;

  const [totalRow] = await db.select({ c: count() }).from(companies).where(where);
  const total = Number(totalRow?.c ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);

  const rows = await db
    .select()
    .from(companies)
    .where(where)
    .orderBy(desc(companies.openJobs))
    .limit(pageSize)
    .offset((current - 1) * pageSize);

  return { items: rows, total, page: current, pageSize, totalPages };
}

export async function getCompanyBySlug(slug: string): Promise<CompanyRow | null> {
  const rows = await db.select().from(companies).where(eq(companies.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getCompanyById(id: string): Promise<CompanyRow | null> {
  const rows = await db.select().from(companies).where(eq(companies.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getCompanyJobs(companyId: string, limit = 6): Promise<JobWithCompany[]> {
  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(and(eq(jobs.companyId, companyId), eq(jobs.isActive, true)))
    .orderBy(desc(jobs.postedAt))
    .limit(limit);
  return mapJobRows(rows);
}

export async function getAllCompaniesFlat(): Promise<CompanyRow[]> {
  return db.select().from(companies).orderBy(desc(companies.openJobs));
}

/* ------------------------- Categories/Skills --------------------- */
export async function getCategoryCounts() {
  const rows = await db
    .select({ category: jobs.category, count: count() })
    .from(jobs)
    .where(eq(jobs.isActive, true))
    .groupBy(jobs.category);
  const map: Record<string, number> = {};
  for (const r of rows) {
    if (r.category) map[r.category] = Number(r.count);
  }
  return map;
}

export async function getSkillCounts(limit = 12) {
  const rows = await db.select({ skills: jobs.skills }).from(jobs).where(eq(jobs.isActive, true));
  const counts: Record<string, number> = {};
  for (const r of rows) {
    for (const s of r.skills ?? []) {
      counts[s] = (counts[s] ?? 0) + 1;
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([skill, count]) => ({ skill, count }));
}

export async function getIndustryCounts() {
  const rows = await db
    .select({ industry: companies.industry, count: count() })
    .from(companies)
    .groupBy(companies.industry);
  const map: Record<string, number> = {};
  for (const r of rows) map[r.industry] = Number(r.count);
  return map;
}

/* --------------------------- Applications ------------------------ */
export async function getUserApplications(userId: string): Promise<ApplicationWithJob[]> {
  const rows = await db
    .select({ app: applications, job: jobs, company: companies })
    .from(applications)
    .leftJoin(jobs, eq(applications.jobId, jobs.id))
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(eq(applications.applicantId, userId))
    .orderBy(desc(applications.appliedAt));
  return rows.map((r) => ({ ...r.app, job: r.job, company: r.company }));
}

export async function getApplicationStatus(userId: string, jobId: string) {
  const rows = await db
    .select()
    .from(applications)
    .where(and(eq(applications.applicantId, userId), eq(applications.jobId, jobId)))
    .limit(1);
  return rows[0] ?? null;
}

export async function getEmployerApplications(employerId: string): Promise<ApplicationWithApplicant[]> {
  const rows = await db
    .select({ app: applications, applicant: users, job: jobs })
    .from(applications)
    .leftJoin(users, eq(applications.applicantId, users.id))
    .leftJoin(jobs, eq(applications.jobId, jobs.id))
    .where(eq(jobs.employerId, employerId))
    .orderBy(desc(applications.appliedAt));
  return rows.map((r) => ({
    ...r.app,
    applicant: r.applicant ? publicUser(r.applicant) : null,
    job: r.job,
  }));
}

export async function getSavedJobs(userId: string): Promise<SavedJobWithJob[]> {
  const rows = await db
    .select({ saved: savedJobs, job: jobs, company: companies })
    .from(savedJobs)
    .leftJoin(jobs, eq(savedJobs.jobId, jobs.id))
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(eq(savedJobs.userId, userId))
    .orderBy(desc(savedJobs.createdAt));
  return rows.map((r) => ({ ...r.saved, job: r.job ? { ...r.job, company: r.company } : null }));
}

export async function isJobSaved(userId: string, jobId: string) {
  const rows = await db
    .select({ id: savedJobs.id })
    .from(savedJobs)
    .where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)))
    .limit(1);
  return rows.length > 0;
}

/* --------------------------- Notifications ----------------------- */
export async function getUserNotifications(userId: string, limit = 50) {
  return db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(limit);
}

export async function getUnreadCount(userId: string) {
  const [row] = await db
    .select({ c: count() })
    .from(notifications)
    .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)));
  return Number(row?.c ?? 0);
}

/* ---------------------------- Messages --------------------------- */
export async function getConversations(userId: string) {
  const sent = await db
    .select({ id: messages.receiverId })
    .from(messages)
    .where(eq(messages.senderId, userId));
  const received = await db
    .select({ id: messages.senderId })
    .from(messages)
    .where(eq(messages.receiverId, userId));
  const ids = new Set<string>([...sent.map((s) => s.id), ...received.map((s) => s.id)]);
  const partnerIds = [...ids];
  if (partnerIds.length === 0) return [];
  const partnerRows = await db
    .select()
    .from(users)
    .where(sql`${users.id} = ANY(${partnerIds})`);
  return partnerRows.map(publicUser);
}

export async function getMessagesBetween(userId: string, partnerId: string) {
  const rows = await db
    .select()
    .from(messages)
    .where(
      or(
        and(eq(messages.senderId, userId), eq(messages.receiverId, partnerId)),
        and(eq(messages.senderId, partnerId), eq(messages.receiverId, userId)),
      ),
    )
    .orderBy(asc(messages.createdAt));
  return rows;
}

/* --------------------------- Interviews -------------------------- */
export async function getInterviewsFor(userId: string, role: "candidate" | "employer") {
  const col = role === "candidate" ? interviews.candidateId : interviews.employerId;
  const rows = await db
    .select({ interview: interviews, application: applications, job: jobs, company: companies })
    .from(interviews)
    .leftJoin(applications, eq(interviews.applicationId, applications.id))
    .leftJoin(jobs, eq(applications.jobId, jobs.id))
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(eq(col, userId))
    .orderBy(asc(interviews.scheduledAt));
  return rows.map((r) => ({ ...r.interview, job: r.job, company: r.company }));
}

/* --------------------------- Recommendations --------------------- */
export async function getRecommendedJobs(userId: string, limit = 6): Promise<JobWithCompany[]> {
  const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  const userSkills = new Set(user?.skills ?? []);
  const allJobs = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(eq(jobs.isActive, true));
  const scored = allJobs
    .map((r) => {
      const overlap = (r.job.skills ?? []).filter((s) => userSkills.has(s)).length;
      return { job: { ...r.job, company: r.company }, score: overlap };
    })
    .sort((a, b) => b.score - a.score || (b.job.postedAt?.getTime() ?? 0) - (a.job.postedAt?.getTime() ?? 0));
  return scored.slice(0, limit).map((s) => s.job);
}

/* ----------------------------- Employer -------------------------- */
export async function getEmployerJobs(employerId: string): Promise<JobWithCompany[]> {
  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(eq(jobs.employerId, employerId))
    .orderBy(desc(jobs.createdAt));
  return mapJobRows(rows);
}

export async function getEmployerStats(employerId: string) {
  const ownJobs = await db.select({ id: jobs.id }).from(jobs).where(eq(jobs.employerId, employerId));
  const jobIds = ownJobs.map((j) => j.id);
  if (jobIds.length === 0) {
    return { jobs: 0, applications: 0, interviews: 0, shortlisted: 0 };
  }
  const [appCount] = await db
    .select({ c: count() })
    .from(applications)
    .where(sql`${applications.jobId} = ANY(${jobIds})`);
  const [shortCount] = await db
    .select({ c: count() })
    .from(applications)
    .where(and(sql`${applications.jobId} = ANY(${jobIds})`, eq(applications.status, "shortlisted")));
  const [intCount] = await db
    .select({ c: count() })
    .from(interviews)
    .where(eq(interviews.employerId, employerId));
  return {
    jobs: jobIds.length,
    applications: Number(appCount?.c ?? 0),
    shortlisted: Number(shortCount?.c ?? 0),
    interviews: Number(intCount?.c ?? 0),
  };
}

/* ------------------------------ Admin ---------------------------- */
export async function getAdminUsers(page = 1, pageSize = 20, role?: string, q?: string) {
  const conditions = [];
  if (role && role !== "all") conditions.push(eq(users.role, role as never));
  if (q) conditions.push(or(ilike(users.name, `%${q}%`), ilike(users.email, `%${q}%`)));
  const where = conditions.length ? and(...conditions) : undefined;
  const [totalRow] = await db.select({ c: count() }).from(users).where(where);
  const total = Number(totalRow?.c ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const rows = await db
    .select()
    .from(users)
    .where(where)
    .orderBy(desc(users.createdAt))
    .limit(pageSize)
    .offset((current - 1) * pageSize);
  return { items: rows.map(publicUser), total, page: current, pageSize, totalPages };
}

export async function getAdminJobs(page = 1, pageSize = 20, q?: string) {
  const conditions = [];
  if (q) conditions.push(ilike(jobs.title, `%${q}%`));
  const where = conditions.length ? and(...conditions) : undefined;
  const [totalRow] = await db.select({ c: count() }).from(jobs).where(where);
  const total = Number(totalRow?.c ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const rows = await db
    .select(jobWithCompanySelect)
    .from(jobs)
    .leftJoin(companies, eq(jobs.companyId, companies.id))
    .where(where)
    .orderBy(desc(jobs.createdAt))
    .limit(pageSize)
    .offset((current - 1) * pageSize);
  return { items: mapJobRows(rows), total, page: current, pageSize, totalPages };
}
