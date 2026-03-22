import { NextResponse } from "next/server";
import { caseStudies } from "@/lib/data/cases";

/**
 * 사례 목록 JSON — 외부 도구·프로토타입 연동용 (읽기 전용)
 */
export function GET() {
  return NextResponse.json({
    version: 1,
    count: caseStudies.length,
    data: caseStudies,
  });
}
