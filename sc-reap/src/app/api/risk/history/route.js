import { NextResponse } from "next/server";
import { getRiskHistory } from "@/server/data-access";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get("limit") ?? 10);
    const data = await getRiskHistory(Number.isNaN(limit) ? 10 : limit);
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json(
      { error: "获取评估历史失败", detail: error.message },
      { status: 500 }
    );
  }
}
