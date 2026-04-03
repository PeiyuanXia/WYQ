import { NextResponse } from "next/server";
import { runRouteAssessment } from "@/lib/risk";
import { createRiskRecord, getPorts, getTransportModes } from "@/server/data-access";

export async function POST(request) {
  try {
    const body = await request.json();
    const { originId, destinationId, modeId } = body;

    if (!originId || !destinationId || !modeId) {
      return NextResponse.json({ error: "参数缺失" }, { status: 400 });
    }

    const ports = await getPorts();
    const modes = await getTransportModes();
    const result = runRouteAssessment({ originId, destinationId, modeId, ports, modes });

    const record = await createRiskRecord({
      originPortId: originId,
      destinationPortId: destinationId,
      modeId,
      score: result.score,
      levelId: result.level.id,
      levelLabel: result.level.label,
      factors: result.factors,
      advice: result.advice
    });

    return NextResponse.json({ data: result, recordId: record.id });
  } catch (error) {
    return NextResponse.json(
      { error: "风险评估失败", detail: error.message },
      { status: 500 }
    );
  }
}
