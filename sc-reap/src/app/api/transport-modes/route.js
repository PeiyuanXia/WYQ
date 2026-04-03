import { NextResponse } from "next/server";
import { getTransportModes } from "@/server/data-access";

export async function GET() {
  try {
    const modes = await getTransportModes();
    return NextResponse.json({ data: modes });
  } catch (error) {
    return NextResponse.json(
      { error: "获取运输方式失败", detail: error.message },
      { status: 500 }
    );
  }
}
