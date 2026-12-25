import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    app: "viralforge-ai",
    mode: process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY ? "ai" : "demo",
    aiProvider: process.env.GEMINI_API_KEY ? "gemini" : process.env.OPENAI_API_KEY ? "openai" : null,
    supabaseConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    time: new Date().toISOString(),
  });
}
