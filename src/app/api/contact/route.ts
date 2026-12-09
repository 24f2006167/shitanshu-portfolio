import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { name?: string; message?: string };
    const name = (body.name ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!message) {
      return NextResponse.json({ ok: false, error: "Message is required." }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      receivedAt: new Date().toISOString(),
      from: name || "Visitor",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
