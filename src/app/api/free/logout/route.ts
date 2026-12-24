import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/nx/auth";

export async function POST() {
  clearSessionCookie();
  return NextResponse.json({ ok: true });
}
