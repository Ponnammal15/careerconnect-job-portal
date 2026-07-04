/* Reusable seeding logic — used by scripts/seed.ts and the /api/seed route. */
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { sql } from "drizzle-orm";
import {
  users,
  companies,
  jobs,
  applications,
  interviews,
  notifications,
  messages,
  savedJobs,
  payments,
} from "@/db/schema";
import {
  COMPANY_DEFS,
  generateJobs,
  mulberry32,
  pick,
  randomInt,
  FIRST_NAMES,
  LAST_NAMES,
  JOB_TITLES_BY_LEVEL,
  SKILL_POOL,
  LOCATIONS_USER,
  UNIVERSITIES,
  DEGREES,
} from "@/lib/seed-data";

const rnd = mulberry32(20260214);
const DEMO_PASSWORD = "Password123!";
const ADMIN_PASSWORD = "Admin123!";

const APP_STATUS = [
  "submitted", "submitted", "reviewed", "reviewed", "shortlisted",
  "interview", "rejected", "hired",
] as const;

const NOTIF_TEMPLATES = [
  { type: "application", title: "Application Update", message: (n: string) => `Your application for ${n} was reviewed by the recruiter.` },
  { type: "interview", title: "Interview Scheduled", message: (n: string) => `Great news! You've been shortlisted for ${n}. Check interview details.` },
  { type: "job", title: "New Recommended Job", message: (n: string) => `A new ${n} role matches your profile. Apply now!` },
  { type: "message", title: "New Message", message: (n: string) => `You have a new message from ${n}.` },
  { type: "system", title: "Welcome to CareerConnect", message: () => `Complete your profile to get matched with top jobs.` },
];

function buildEmail(first: string, last: string, domain: string, used: Set<string>) {
  let base = `${first}.${last}`.toLowerCase().replace(/[^a-z.]/g, "");
  let email = `${base}@${domain}`;
  let i = 2;
  while (used.has(email)) {
    email = `${base}${i}@${domain}`;
    i++;
  }
  used.add(email);
  return email;
}

export async function runSeed() {
  await db.execute(
    sql`TRUNCATE TABLE users, companies, jobs, applications, interviews, notifications, messages, saved_jobs, payments CASCADE;`,
  );

  const demoHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const adminHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const usedEmails = new Set<string>();

  // Admin
  const adminId = randomUUID();
  await db.insert(users).values({
    id: adminId,
    name: "Platform Admin",
    email: "admin@careerconnect.com",
    password: adminHash,
    role: "admin",
    avatarColor: "#dc2626",
    headline: "CareerConnect Administrator",
    bio: "Platform administrator overseeing CareerConnect operations.",
    emailVerified: true,
    isPremium: true,
  });
  usedEmails.add("admin@careerconnect.com");

  // Recruiters (30)
  const recruiterRows: ((typeof users.$inferInsert) & { id: string })[] = [];
  for (let r = 0; r < 30; r++) {
    const def = COMPANY_DEFS[r];
    const id = randomUUID();
    const parts = def.recruiterName.split(" ");
    const email =
      r === 0
        ? "recruiter@nimustech.com"
        : buildEmail(parts[0], parts.slice(1).join(""), def.website, usedEmails);
    recruiterRows.push({
      id, name: def.recruiterName, email, password: demoHash, role: "employer",
      avatarColor: pick(["#4f46e5", "#7c3aed", "#db2777", "#0891b2", "#059669", "#d97706"], rnd),
      headline: `Talent Recruiter at ${def.name}`,
      bio: `Experienced recruiter at ${def.name}, hiring top talent across ${def.industry}.`,
      phone: `+1${randomInt(200, 989)}${randomInt(100, 999)}${randomInt(1000, 9999)}`,
      location: def.headquarters, emailVerified: true, provider: "credentials",
    });
  }
  await db.insert(users).values(recruiterRows);

  // Companies (50)
  const companyRows = COMPANY_DEFS.map((def, i) => ({
    id: randomUUID(),
    name: def.name,
    slug: def.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    logoColor: pick(["#4f46e5", "#7c3aed", "#db2777", "#2563eb", "#0891b2", "#059669", "#d97706", "#dc2626", "#9333ea", "#0d9488"], rnd),
    industry: def.industry, website: def.website, description: def.description,
    headquarters: def.headquarters, companySize: def.companySize, foundedYear: def.foundedYear,
    specialties: def.specialties, ownerId: recruiterRows[i % 30].id,
  }));
  await db.insert(companies).values(companyRows);

  // Job seekers (100)
  const seekerRows: ((typeof users.$inferInsert) & { id: string })[] = [];
  for (let i = 0; i < 100; i++) {
    const first = FIRST_NAMES[i % FIRST_NAMES.length];
    const last = LAST_NAMES[(i * 7) % LAST_NAMES.length];
    const id = randomUUID();
    const email = i === 0 ? "emma.thompson@example.com" : buildEmail(first, last, "example.com", usedEmails);
    const level = i % 3 === 0 ? "senior" : i % 3 === 1 ? "mid" : "junior";
    const titlePool = JOB_TITLES_BY_LEVEL[level as keyof typeof JOB_TITLES_BY_LEVEL];
    const skillCount = randomInt(4, 9, rnd);
    const skills = Array.from(new Set(Array.from({ length: skillCount }, () => pick(SKILL_POOL, rnd))));
    const eduYears = ["2016", "2018", "2019", "2020", "2021", "2022", "2023"];
    seekerRows.push({
      id, name: i === 0 ? "Emma Thompson" : `${first} ${last}`, email, password: demoHash, role: "jobseeker",
      avatarColor: pick(["#4f46e5", "#7c3aed", "#db2777", "#2563eb", "#0891b2", "#059669", "#d97706", "#0d9488"], rnd),
      headline: pick(titlePool as readonly string[], rnd),
      bio: `${pick(titlePool as readonly string[], rnd)} passionate about building impactful products and growing a career in technology.`,
      location: pick(LOCATIONS_USER, rnd), skills,
      experienceYears: level === "senior" ? randomInt(6, 12, rnd) : level === "mid" ? randomInt(3, 6, rnd) : randomInt(0, 3, rnd),
      currentCompany: i % 4 === 0 ? pick(companyRows, rnd).name : undefined,
      currentTitle: pick(titlePool as readonly string[], rnd),
      education: [{ degree: pick(DEGREES, rnd), school: pick(UNIVERSITIES, rnd), startYear: pick(eduYears, rnd), endYear: pick(eduYears, rnd) }],
      emailVerified: i % 5 !== 0, provider: "credentials",
      resumeUrl: i % 3 === 0 ? `/resumes/${id}.pdf` : undefined, isPremium: i % 10 === 0,
    });
  }
  await db.insert(users).values(seekerRows);

  // Jobs (70)
  const genJobs = generateJobs(rnd);
  const now = Date.now();
  const jobRows = genJobs.map((g) => {
    const company = companyRows[g.companyIndex];
    return {
      id: randomUUID(), title: g.title, companyId: company.id, employerId: company.ownerId,
      location: g.location, salaryMin: g.salaryMin, salaryMax: g.salaryMax, currency: "USD",
      experienceLevel: g.experienceLevel, skills: g.skills, description: g.description,
      responsibilities: g.responsibilities, qualifications: g.qualifications, benefits: g.benefits,
      vacancies: g.vacancies, jobType: g.jobType, workMode: g.workMode, category: g.category,
      postedAt: new Date(now - g.postedDaysAgo * 86400000), deadline: new Date(now + g.deadlineDaysFromNow * 86400000),
      isFeatured: g.isFeatured, isActive: true, views: randomInt(20, 900, rnd),
    };
  });
  await db.insert(jobs).values(jobRows);
  for (const company of companyRows) {
    const count = jobRows.filter((j) => j.companyId === company.id).length;
    if (count > 0) await db.update(companies).set({ openJobs: count }).where(sql`id = ${company.id}`);
  }

  // Applications (200)
  const activeJobs = jobRows.filter((j) => j.isActive);
  const appRows: ((typeof applications.$inferInsert) & { id: string })[] = [];
  const seenPairs = new Set<string>();
  let attempts = 0;
  while (appRows.length < 200 && attempts < 2000) {
    attempts++;
    const seeker = pick(seekerRows, rnd);
    const job = pick(activeJobs, rnd);
    const key = `${job.id}:${seeker.id}`;
    if (seenPairs.has(key)) continue;
    seenPairs.add(key);
    appRows.push({
      id: randomUUID(), jobId: job.id, applicantId: seeker.id,
      coverLetter: `I'm excited to apply for the ${job.title} position. My background in ${seeker.skills?.slice(0, 3).join(", ")} makes me a strong fit for this role.`,
      resumeUrl: seeker.resumeUrl, status: pick(APP_STATUS, rnd), rating: randomInt(3, 5, rnd),
      appliedAt: new Date(now - randomInt(1, 30, rnd) * 86400000), updatedAt: new Date(now - randomInt(0, 5, rnd) * 86400000),
    });
  }
  await db.insert(applications).values(appRows);

  // Interviews (50)
  const interviewable = appRows.filter((a) => a.status === "interview" || a.status === "shortlisted" || a.status === "hired");
  const interviewRows: (typeof interviews.$inferInsert)[] = [];
  for (let i = 0; i < 50; i++) {
    const app = interviewable[i % Math.max(1, interviewable.length)] ?? appRows[i % appRows.length];
    if (!app) continue;
    const job = jobRows.find((j) => j.id === app.jobId);
    const employerId = job?.employerId ?? recruiterRows[0].id;
    interviewRows.push({
      id: randomUUID(), applicationId: app.id, candidateId: app.applicantId, employerId,
      scheduledAt: new Date(now + randomInt(-2, 14, rnd) * 86400000 + randomInt(9, 17, rnd) * 3600000),
      durationMin: pick([30, 45, 60], rnd), type: pick(["online", "onsite", "phone"], rnd),
      meetingLink: "https://meet.careerconnect.example/" + randomUUID().slice(0, 8),
      notes: pick(["Technical round focusing on system design.", "Behavioral interview with hiring manager.", "Final round with the team.", "Take-home assignment review."], rnd),
      status: pick(["scheduled", "scheduled", "completed", "cancelled"], rnd),
    });
  }
  if (interviewRows.length) await db.insert(interviews).values(interviewRows);

  // Notifications (100)
  const notifRows: (typeof notifications.$inferInsert)[] = [];
  for (let i = 0; i < 100; i++) {
    const seeker = pick(seekerRows, rnd);
    const job = pick(jobRows, rnd);
    const tpl = pick(NOTIF_TEMPLATES, rnd);
    notifRows.push({
      id: randomUUID(), userId: seeker.id, type: tpl.type, title: tpl.title,
      message: tpl.message(job.title), link: `/jobs/${job.id}`, isRead: i % 3 === 0,
      createdAt: new Date(now - randomInt(0, 20, rnd) * 86400000),
    });
  }
  await db.insert(notifications).values(notifRows);

  // Messages
  const messageRows: (typeof messages.$inferInsert)[] = [];
  for (let i = 0; i < 80; i++) {
    const app = pick(appRows, rnd);
    const job = jobRows.find((j) => j.id === app.jobId);
    const employerId = job?.employerId ?? recruiterRows[0].id;
    const convoId = [app.applicantId, employerId].sort().join("-");
    const fromEmployer = rnd() > 0.5;
    const msgs = [
      fromEmployer ? `Hi! Thanks for applying to ${job?.title}. Are you available for a quick chat this week?` : `Hello! I'm very interested in the ${job?.title} role. Looking forward to next steps.`,
      fromEmployer ? `Your profile looks great. Could you share your availability for an interview?` : `Sure, I'm flexible. Wednesday or Thursday afternoon works for me.`,
    ];
    msgs.forEach((content, idx) => {
      messageRows.push({
        id: randomUUID(), conversationId: convoId,
        senderId: idx === 0 ? (fromEmployer ? employerId : app.applicantId) : (fromEmployer ? app.applicantId : employerId),
        receiverId: idx === 0 ? (fromEmployer ? app.applicantId : employerId) : (fromEmployer ? employerId : app.applicantId),
        content, isRead: idx === 0, createdAt: new Date(now - randomInt(0, 10, rnd) * 86400000 - (1 - idx) * 3600000),
      });
    });
  }
  if (messageRows.length) await db.insert(messages).values(messageRows);

  // Saved jobs
  const savedRows: (typeof savedJobs.$inferInsert)[] = [];
  const seenSaved = new Set<string>();
  for (let i = 0; i < 120; i++) {
    const seeker = pick(seekerRows, rnd);
    const job = pick(activeJobs, rnd);
    const key = `${seeker.id}:${job.id}`;
    if (seenSaved.has(key)) continue;
    seenSaved.add(key);
    savedRows.push({ id: randomUUID(), userId: seeker.id, jobId: job.id, createdAt: new Date(now - randomInt(0, 30, rnd) * 86400000) });
  }
  if (savedRows.length) await db.insert(savedJobs).values(savedRows);

  // Payments
  const paymentRows: (typeof payments.$inferInsert)[] = [];
  for (const s of seekerRows.filter((s) => s.isPremium).slice(0, 10)) {
    paymentRows.push({ id: randomUUID(), userId: s.id, amount: 19, currency: "USD", plan: "jobseeker_premium", status: "completed", invoiceNumber: `INV-CC-${randomInt(10000, 99999, rnd)}`, createdAt: new Date(now - randomInt(1, 60, rnd) * 86400000) });
  }
  for (let i = 0; i < 8; i++) {
    const recruiter = pick(recruiterRows, rnd);
    paymentRows.push({ id: randomUUID(), userId: recruiter.id, amount: 99, currency: "USD", plan: "recruiter_pro", status: "completed", invoiceNumber: `INV-CC-${randomInt(10000, 99999, rnd)}`, createdAt: new Date(now - randomInt(1, 90, rnd) * 86400000) });
  }
  if (paymentRows.length) await db.insert(payments).values(paymentRows);

  return {
    admin: 1, recruiters: recruiterRows.length, companies: companyRows.length,
    seekers: seekerRows.length, jobs: jobRows.length, applications: appRows.length,
    interviews: interviewRows.length, notifications: notifRows.length,
    messages: messageRows.length, savedJobs: savedRows.length, payments: paymentRows.length,
  };
}
