/* CLI entry point for seeding. Run with:  npx tsx scripts/seed.ts */
import "dotenv/config";
import { runSeed } from "../src/lib/run-seed";

runSeed()
  .then((summary) => {
    console.log("\n🎉 Seed complete!", summary);
    console.log("\nDemo logins:");
    console.log("  Admin     → admin@careerconnect.com / Admin123!");
    console.log("  Recruiter → recruiter@nimustech.com / Password123!");
    console.log("  Seeker    → emma.thompson@example.com / Password123!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
