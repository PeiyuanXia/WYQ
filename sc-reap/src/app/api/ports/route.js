import { NextResponse } from "next/server";
import { getPorts } from "@/server/data-access";

export async function GET() {
  try {
    const ports = await getPorts();
    return NextResponse.json({ data: ports });
  } catch (error) {
    return NextResponse.json(
      { error: "获取港口数据失败", detail: error.message },
      { status: 500 }
    );
  }
}
