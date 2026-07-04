import { NextRequest } from "next/server";
import { db } from "@/db";
import { payments, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await db
    .select()
    .from(payments)
    .where(eq(payments.userId, user.id));
  return Response.json({ items });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const plan = String(body.plan ?? "jobseeker_premium");
  const amount = Number(body.amount ?? 19);

  const [payment] = await db
    .insert(payments)
    .values({
      userId: user.id,
      amount,
      currency: "USD",
      plan,
      status: "completed",
      invoiceNumber: `INV-CC-${Date.now().toString().slice(-6)}`,
    })
    .returning();

  // Unlock premium features for jobseeker plans
  if (plan === "jobseeker_premium") {
    await db.update(users).set({ isPremium: true }).where(eq(users.id, user.id));
  }

  return Response.json({ payment });
}
