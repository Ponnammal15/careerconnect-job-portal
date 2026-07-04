import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { db } from "@/db";
import { users, companies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, signToken, setSessionCookie } from "@/lib/auth";
import { slugify, stringToColor } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    const role: "jobseeker" | "employer" =
      body.role === "employer" ? "employer" : "jobseeker";
    const companyName = String(body.companyName ?? "").trim();

    if (!name || !email || !password) {
      return Response.json({ error: "Name, email and password are required" }, { status: 400 });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return Response.json({ error: "Please enter a valid email address" }, { status: 400 });
    }
    if (password.length < 8) {
      return Response.json({ error: "Password must be at least 8 characters" }, { status: 400 });
    }
    if (role === "employer" && !companyName) {
      return Response.json({ error: "Company name is required for employer accounts" }, { status: 400 });
    }

    const [existing] = await db.select().from(users).where(eq(users.email, email));
    if (existing) {
      return Response.json({ error: "An account with this email already exists" }, { status: 409 });
    }

    const id = randomUUID();
    const hash = await hashPassword(password);
    const [user] = await db
      .insert(users)
      .values({
        id,
        name,
        email,
        password: hash,
        role,
        avatarColor: stringToColor(name),
        emailVerified: true,
        headline:
          role === "employer"
            ? companyName
              ? `Recruiter at ${companyName}`
              : "Recruiter"
            : undefined,
      })
      .returning();

    if (role === "employer" && companyName) {
      await db.insert(companies).values({
        id: randomUUID(),
        name: companyName,
        slug: slugify(`${companyName}-${id.slice(0, 6)}`),
        logoColor: stringToColor(companyName),
        industry: "Software",
        description: `${companyName} is hiring top talent on CareerConnect.`,
        headquarters: "Remote",
        companySize: "1-50",
        ownerId: id,
      });
    }

    const token = await signToken({ sub: user.id, email: user.email, role: user.role });
    await setSessionCookie(token);
    const { password: _pw, ...safe } = user;
    return Response.json({ user: safe });
  } catch {
    return Response.json({ error: "Registration failed. Please try again." }, { status: 500 });
  }
}
