import "server-only";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

const TOKEN_COOKIE = "cc_token";
const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "careerconnect-dev-secret-change-me-in-production-32+chars",
);
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export type SessionPayload = {
  sub: string;
  email: string;
  role: string;
};

export async function signToken(payload: SessionPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string) {
  const store = await cookies();
  store.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.set(TOKEN_COOKIE, "", { path: "/", maxAge: 0 });
}

export function getTokenCookieName() {
  return TOKEN_COOKIE;
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(TOKEN_COOKIE)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export type SafeUser = Omit<(typeof users)["$inferSelect"], "password">;

export async function getCurrentUser(): Promise<SafeUser | null> {
  const session = await getSession();
  if (!session) return null;
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.sub));
  if (!user || user.isBlocked) return null;
  const { password: _password, ...safe } = user;
  return safe;
}

type AuthError = { status: number; message: string };

export async function requireRole(
  role: "jobseeker" | "employer" | "admin",
): Promise<{ user: SafeUser | null; error: AuthError | null }> {
  const user = await getCurrentUser();
  if (!user) {
    return { user: null, error: { status: 401, message: "Authentication required" } };
  }
  if (user.role !== role) {
    return { user, error: { status: 403, message: "Insufficient permissions" } };
  }
  return { user, error: null };
}
