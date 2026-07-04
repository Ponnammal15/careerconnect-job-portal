import { runSeed } from "@/lib/run-seed";

export const dynamic = "force-dynamic";

// Re-seed the entire demo dataset. Intended for the local/demo environment.
export async function POST() {
  try {
    const summary = await runSeed();
    return Response.json({ ok: true, summary });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "Seed failed" },
      { status: 500 },
    );
  }
}
