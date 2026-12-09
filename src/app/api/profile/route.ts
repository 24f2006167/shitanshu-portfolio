import { NextResponse } from "next/server";
import { PROFILE, PROJECTS, TIMELINE, STACK_GROUPS } from "@/data/profile";

export async function GET() {
  return NextResponse.json({
    profile: PROFILE,
    projects: PROJECTS,
    timeline: TIMELINE,
    stack: STACK_GROUPS,
  });
}
