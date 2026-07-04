import { NextRequest } from "next/server";
import { getCompanies } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = new URL(req.url).searchParams;
  const result = await getCompanies({
    page: Number(sp.get("page") ?? 1),
    pageSize: Number(sp.get("pageSize") ?? 12),
    industry: sp.get("industry") ?? undefined,
    q: sp.get("q") ?? undefined,
  });
  return Response.json(result);
}
