"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers";
import { Card, Avatar, EmptyState, Skeleton, cn } from "@/components/ui";
import { toast } from "sonner";
import type { UserPublic } from "@/lib/data";

type Msg = { id: string; senderId: string; content: string; createdAt: string };

export function Messenger() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<UserPublic[] | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [thread, setThread] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api<{ conversations: UserPublic[] }>("/api/messages")
      .then((d) => { setConversations(d.conversations); if (d.conversations[0]) setActive(d.conversations[0].id); })
      .catch(() => setConversations([]));
  }, []);

  useEffect(() => {
    if (!active) return;
    api<{ items: Msg[] }>(`/api/messages?partnerId=${active}`)
      .then((d) => { setThread(d.items); setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50); })
      .catch(() => setThread([]));
  }, [active]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !active) return;
    setSending(true);
    const content = text.trim();
    setText("");
    const optimistic: Msg = { id: `tmp-${Date.now()}`, senderId: user!.id, content, createdAt: new Date().toISOString() };
    setThread((p) => [...p, optimistic]);
    try {
      await api("/api/messages", { method: "POST", body: JSON.stringify({ receiverId: active, content }) });
    } catch {
      toast.error("Message could not be sent");
      setThread((p) => p.filter((m) => m.id !== optimistic.id));
      setText(content);
    } finally {
      setSending(false);
    }
  }

  const partner = conversations?.find((c) => c.id === active);

  return (
    <Card className="grid h-[70vh] grid-cols-1 overflow-hidden sm:grid-cols-[280px_1fr]">
      <div className="border-r border-slate-100 dark:border-slate-800">
        <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Inbox</p>
        </div>
        <div className="h-[calc(70vh-49px)] overflow-y-auto">
          {!conversations ? (
            <div className="space-y-2 p-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}</div>
          ) : conversations.length === 0 ? (
            <p className="p-4 text-sm text-slate-400">No conversations yet.</p>
          ) : (
            conversations.map((c) => (
              <button key={c.id} onClick={() => setActive(c.id)} className={cn("flex w-full items-center gap-3 border-b border-slate-50 px-4 py-3 text-left transition dark:border-slate-800/60", active === c.id ? "bg-brand-50 dark:bg-brand-950/30" : "hover:bg-slate-50 dark:hover:bg-slate-800/50")}>
                <Avatar name={c.name} color={c.avatarColor} size={36} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{c.name}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{c.headline || c.email}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
      <div className="flex flex-col">
        {partner ? (
          <>
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <Avatar name={partner.name} color={partner.avatarColor} size={36} />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{partner.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{partner.headline}</p>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {thread.map((m) => {
                const mine = m.senderId === user?.id;
                return (
                  <div key={m.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[75%] rounded-2xl px-3.5 py-2 text-sm", mine ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100")}>{m.content}</div>
                  </div>
                );
              })}
              <div ref={endRef} />
            </div>
            <form onSubmit={send} className="flex items-center gap-2 border-t border-slate-100 p-3 dark:border-slate-800">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message..." className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800" />
              <button type="submit" disabled={sending || !text.trim()} className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white"><Send className="h-4 w-4" /></button>
            </form>
          </>
        ) : (
          <div className="grid place-items-center p-8">
            <EmptyState icon={<MessageSquare className="h-10 w-10" />} title="Select a conversation" description="Choose a contact to start chatting." />
          </div>
        )}
      </div>
    </Card>
  );
}
