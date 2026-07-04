import "dotenv/config";
import { db } from "./index";
import { companies, jobs } from "./schema";
import { COMPANY_DEFS, generateJobs, mulberry32 } from "../lib/seed-data";
import { randomUUID } from "crypto";

console.log("DATABASE_URL =", process.env.DATABASE_URL);
function slugify(text: string) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

async function seed() {
    console.log("Seeding database...");

    // Insert companies
    const companyRows = COMPANY_DEFS.map((c) => ({
        id: randomUUID(),
        name: c.name,
        slug: slugify(c.name),
        industry: c.industry,
        website: c.website,
        description: c.description,
        headquarters: c.headquarters,
        companySize: c.companySize,
        foundedYear: c.foundedYear,
        specialties: c.specialties,
    }));

    await db.insert(companies).values(companyRows);

    // Generate and insert jobs
    const rnd = mulberry32(12345);
    const generatedJobs = generateJobs(rnd);

    const jobRows = generatedJobs.map((j) => ({
        id: randomUUID(),
        title: j.title,
        companyId: companyRows[j.companyIndex].id,
        location: j.location,
        salaryMin: j.salaryMin,
        salaryMax: j.salaryMax,
        currency: "USD",
        experienceLevel: j.experienceLevel,
        skills: j.skills,
        description: j.description,
        responsibilities: j.responsibilities,
        qualifications: j.qualifications,
        benefits: j.benefits,
        vacancies: j.vacancies,
        jobType: j.jobType,
        workMode: j.workMode,
        category: j.category,
        isFeatured: j.isFeatured,
    }));

    await db.insert(jobs).values(jobRows);

    console.log("✅ Database seeded successfully!");
}

seed()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error(err);
        process.exit(1);
    });