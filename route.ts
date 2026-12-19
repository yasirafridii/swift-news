import { NextResponse } from "next/server";
import { getLatestNews } from "@/lib/news";
export const revalidate = 600;
export async function GET() {
  return NextResponse.json({ stories: await getLatestNews() }, { headers: { "Cache-Control": "s-maxage=600, stale-while-revalidate=300" } });
}
