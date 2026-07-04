import { randomUUID } from "node:crypto";
import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
  pgEnum,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export type UserRole = "jobseeker" | "employer" | "admin";
export type WorkMode = "Remote" | "Hybrid" | "On-site";
export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";
export type ApplicationStatus =
  | "submitted"
  | "reviewed"
  | "shortlisted"
  | "interview"
  | "rejected"
  | "hired";

export const userRoleEnum = pgEnum("user_role", ["jobseeker", "employer", "admin"]);

/* ------------------------------------------------------------------ */
/* Users                                                              */
/* ------------------------------------------------------------------ */
export const users = pgTable(
  "users",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    name: text("name").notNull(),
    email: text("email").notNull(),
    password: text("password"),
    role: text("role").$type<UserRole>().notNull().default("jobseeker"),
    avatarUrl: text("avatar_url"),
    avatarColor: text("avatar_color").notNull().default("#4f46e5"),
    headline: text("headline"),
    bio: text("bio"),
    phone: text("phone"),
    location: text("location"),
    resumeUrl: text("resume_url"),
    resumeText: text("resume_text"),
    skills: text("skills").array(),
    experienceYears: integer("experience_years").default(0),
    currentCompany: text("current_company"),
    currentTitle: text("current_title"),
    education: jsonb("education").$type<EducationItem[]>(),
    workExperience: jsonb("work_experience").$type<WorkExperienceItem[]>(),
    emailVerified: boolean("email_verified").notNull().default(false),
    twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
    isBlocked: boolean("is_blocked").notNull().default(false),
    provider: text("provider").notNull().default("credentials"),
    isPremium: boolean("is_premium").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    emailIdx: uniqueIndex("users_email_idx").on(t.email),
    roleIdx: index("users_role_idx").on(t.role),
  }),
);

export type EducationItem = {
  degree: string;
  school: string;
  startYear: string;
  endYear: string;
};

export type WorkExperienceItem = {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

/* ------------------------------------------------------------------ */
/* Companies                                                          */
/* ------------------------------------------------------------------ */
export const companies = pgTable(
  "companies",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    logoColor: text("logo_color").notNull().default("#4f46e5"),
    logoUrl: text("logo_url"),
    industry: text("industry").notNull(),
    website: text("website"),
    description: text("description").notNull(),
    headquarters: text("headquarters"),
    companySize: text("company_size"),
    foundedYear: integer("founded_year"),
    specialties: text("specialties").array(),
    ownerId: text("owner_id").references(() => users.id, { onDelete: "set null" }),
    openJobs: integer("open_jobs").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    slugIdx: uniqueIndex("companies_slug_idx").on(t.slug),
    industryIdx: index("companies_industry_idx").on(t.industry),
  }),
);

/* ------------------------------------------------------------------ */
/* Jobs                                                               */
/* ------------------------------------------------------------------ */
export const jobs = pgTable(
  "jobs",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    title: text("title").notNull(),
    companyId: text("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    employerId: text("employer_id").references(() => users.id, { onDelete: "set null" }),
    location: text("location").notNull(),
    salaryMin: integer("salary_min"),
    salaryMax: integer("salary_max"),
    currency: text("currency").notNull().default("USD"),
    experienceLevel: text("experience_level"),
    skills: text("skills").array(),
    description: text("description").notNull(),
    responsibilities: text("responsibilities").notNull(),
    qualifications: text("qualifications").notNull(),
    benefits: text("benefits"),
    vacancies: integer("vacancies").notNull().default(1),
    jobType: text("job_type").$type<JobType>().notNull().default("Full-time"),
    workMode: text("work_mode").$type<WorkMode>().notNull().default("On-site"),
    category: text("category"),
    postedAt: timestamp("posted_at", { withTimezone: true }).notNull().defaultNow(),
    deadline: timestamp("deadline", { withTimezone: true }),
    isFeatured: boolean("is_featured").notNull().default(false),
    isActive: boolean("is_active").notNull().default(true),
    views: integer("views").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    companyIdx: index("jobs_company_idx").on(t.companyId),
    categoryIdx: index("jobs_category_idx").on(t.category),
    featuredIdx: index("jobs_featured_idx").on(t.isFeatured),
    titleIdx: index("jobs_title_idx").on(t.title),
  }),
);

/* ------------------------------------------------------------------ */
/* Applications                                                       */
/* ------------------------------------------------------------------ */
export const applications = pgTable(
  "applications",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    jobId: text("job_id")
      .notNull()
      .references(() => jobs.id, { onDelete: "cascade" }),
    applicantId: text("applicant_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    coverLetter: text("cover_letter"),
    resumeUrl: text("resume_url"),
    status: text("status").$type<ApplicationStatus>().notNull().default("submitted"),
    rating: integer("rating"),
    appliedAt: timestamp("applied_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    jobIdx: index("apps_job_idx").on(t.jobId),
    applicantIdx: index("apps_applicant_idx").on(t.applicantId),
    statusIdx: index("apps_status_idx").on(t.status),
    uniqApp: uniqueIndex("apps_unique_idx").on(t.jobId, t.applicantId),
  }),
);

/* ------------------------------------------------------------------ */
/* Interviews                                                         */
/* ------------------------------------------------------------------ */
export const interviews = pgTable(
  "interviews",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    applicationId: text("application_id")
      .notNull()
      .references(() => applications.id, { onDelete: "cascade" }),
    candidateId: text("candidate_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    employerId: text("employer_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    scheduledAt: timestamp("scheduled_at", { withTimezone: true }).notNull(),
    durationMin: integer("duration_min").notNull().default(45),
    type: text("type").notNull().default("online"),
    location: text("location"),
    meetingLink: text("meeting_link"),
    notes: text("notes"),
    status: text("status").notNull().default("scheduled"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    candidateIdx: index("interviews_candidate_idx").on(t.candidateId),
    employerIdx: index("interviews_employer_idx").on(t.employerId),
  }),
);

/* ------------------------------------------------------------------ */
/* Notifications                                                      */
/* ------------------------------------------------------------------ */
export const notifications = pgTable(
  "notifications",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    title: text("title").notNull(),
    message: text("message").notNull(),
    link: text("link"),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    userIdx: index("notifications_user_idx").on(t.userId),
    readIdx: index("notifications_read_idx").on(t.isRead),
  }),
);

/* ------------------------------------------------------------------ */
/* Messages                                                           */
/* ------------------------------------------------------------------ */
export const messages = pgTable(
  "messages",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    conversationId: text("conversation_id").notNull(),
    senderId: text("sender_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    receiverId: text("receiver_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    content: text("content").notNull(),
    attachmentUrl: text("attachment_url"),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    conversationIdx: index("messages_conversation_idx").on(t.conversationId),
    receiverIdx: index("messages_receiver_idx").on(t.receiverId),
  }),
);

/* ------------------------------------------------------------------ */
/* Saved Jobs                                                         */
/* ------------------------------------------------------------------ */
export const savedJobs = pgTable(
  "saved_jobs",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    jobId: text("job_id")
      .notNull()
      .references(() => jobs.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    userIdx: index("saved_user_idx").on(t.userId),
    uniqSave: uniqueIndex("saved_unique_idx").on(t.userId, t.jobId),
  }),
);

/* ------------------------------------------------------------------ */
/* Payments                                                           */
/* ------------------------------------------------------------------ */
export const payments = pgTable(
  "payments",
  {
    id: text("id").primaryKey().$defaultFn(() => randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    companyId: text("company_id").references(() => companies.id, { onDelete: "set null" }),
    amount: integer("amount").notNull(),
    currency: text("currency").notNull().default("USD"),
    plan: text("plan").notNull(),
    status: text("status").notNull().default("completed"),
    invoiceNumber: text("invoice_number").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    userIdx: index("payments_user_idx").on(t.userId),
  }),
);

export const DbSchema = {
  users,
  companies,
  jobs,
  applications,
  interviews,
  notifications,
  messages,
  savedJobs,
  payments,
};
