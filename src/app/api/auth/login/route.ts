import { NextRequest } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verifyPassword, signToken, setSessionCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!email || !password) {
      return Response.json({ error: "Email and password are required" }, { status: 400 });
    }

    const [user] = await db.select().from(users).where(eq(users.email, email));
    if (!user || !user.password) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }
    if (user.isBlocked) {
      return Response.json({ error: "Your account has been suspended" }, { status: 403 });
    }

    const ok = await verifyPassword(password, user.password);
    if (!ok) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = await signToken({ sub: user.id, email: user.email, role: user.role });
    await setSessionCookie(token);
    const { password: _pw, ...safe } = user;
    return Response.json({ user: safe });
  } catch {
    return Response.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}
