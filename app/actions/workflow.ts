"use server";

import type { AxAreaId } from "@/lib/types/workflow";

export type WorkflowPayload = {
  taskDefinition: string;
  painPoint: string;
  toBe: string;
  axAreas: AxAreaId[];
};

export type WorkflowSubmitResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

function sanitize(s: string, max: number) {
  return s.trim().slice(0, max);
}

export async function submitWorkflow(
  payload: WorkflowPayload
): Promise<WorkflowSubmitResult> {
  const taskDefinition = sanitize(payload.taskDefinition, 4000);
  const painPoint = sanitize(payload.painPoint, 4000);
  const toBe = sanitize(payload.toBe, 4000);
  const axAreas = Array.isArray(payload.axAreas) ? payload.axAreas : [];

  if (!taskDefinition || !painPoint || !toBe) {
    return { ok: false, error: "필수 항목을 모두 입력해 주세요." };
  }

  if (axAreas.length === 0) {
    return {
      ok: false,
      error: "AX 적용 영역을 하나 이상 선택해 주세요.",
    };
  }

  console.info("[workflow] submitted", {
    taskDefinition: `${taskDefinition.slice(0, 80)}…`,
    painPoint: `${painPoint.slice(0, 80)}…`,
    toBe: `${toBe.slice(0, 80)}…`,
    axAreas,
  });

  return {
    ok: true,
    message:
      "워크플로우 초안이 등록되었습니다. (데모: 서버 콘솔에 요약이 기록됩니다.)",
  };
}
