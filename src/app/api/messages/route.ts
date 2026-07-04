import { NextRequest } from "next/server";
import { db } from "@/db";
import { messages, users } from "@/db/schema";
import { eq, and, or } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getConversations, getMessagesBetween, publicUser } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const partnerId = new URL(req.url).searchParams.get("partnerId");
  if (partnerId) {
    const [partner] = await db.select().from(users).where(eq(users.id, partnerId));
    const items = await getMessagesBetween(user.id, partnerId);
    return Response.json({ partner: partner ? publicUser(partner) : null, items });
  }
  const conversations = await getConversations(user.id);
  return Response.json({ conversations });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const receiverId = String(body.receiverId ?? "");
  const content = String(body.content ?? "").trim();
  if (!receiverId || !content) {
    return Response.json({ error: "Receiver and content are required" }, { status: 400 });
  }
  if (receiverId === user.id) {
    return Response.json({ error: "Cannot message yourself" }, { status: 400 });
  }
  const [msg] = await db
    .insert(messages)
    .values({
      conversationId: [user.id, receiverId].sort().join("-"),
      senderId: user.id,
      receiverId,
      content,
      attachmentUrl: body.attachmentUrl ? String(body.attachmentUrl) : null,
    })
    .returning();
  return Response.json({ message: msg });
}
