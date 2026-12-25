import { NextRequest, NextResponse } from "next/server";
import { generateRequestSchema } from "@/lib/validation";
import {
  analyzeVideoText, exploreTrends, formatVideoPrompt, generateCaptions,
  generateHashtags, generateIdeas, generateScript, generateThumbnail,
  generateVideoPrompt, type PromptInput,
} from "@/lib/generator";

// Basic in-memory rate limit (per instance). Use a shared store in production.
const hits = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 30;
const WINDOW_MS = 60_000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

const s = (v: unknown, fallback = "") => (typeof v === "string" && v ? v : fallback);
const n = (v: unknown, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

function localGenerate(tool: string, input: Record<string, unknown>, seed: number) {
  switch (tool) {
    case "ideas":
      return generateIdeas({
        niche: s(input.niche, "Entertainment"), keyword: s(input.keyword),
        platform: s(input.platform, "Instagram"), language: s(input.language, "English"),
        country: s(input.country, "India"), format: s(input.format, "Reels"),
        audience: s(input.audience, "general"), seed,
      });
    case "video-prompt": {
      const promptInput: PromptInput = {
        idea: s(input.idea), niche: s(input.niche, "Entertainment"),
        platform: s(input.platform, "Instagram"), duration: n(input.duration, 15),
        aspectRatio: s(input.aspectRatio, "9:16"), style: s(input.style, "Cinematic"),
        language: s(input.language, "English"), audience: s(input.audience, "general"),
        tone: s(input.tone, "Emotional"), camera: s(input.camera, "Auto"),
        generator: s(input.generator, "Generic AI Video Generator"), seed,
      };
      const result = generateVideoPrompt(promptInput);
      return { ...result, text: formatVideoPrompt(result, promptInput) };
    }
    case "captions":
      return generateCaptions({
        topic: s(input.topic), description: s(input.description),
        platform: s(input.platform, "Instagram"), audience: s(input.audience, "general"),
        language: s(input.language, "English"), tone: s(input.tone, "Casual"),
        goal: s(input.goal, "Comments"), cta: s(input.cta, "Comment"), seed,
      });
    case "hashtags":
      return generateHashtags({
        platform: s(input.platform, "Instagram"), niche: s(input.niche, "Entertainment"),
        topic: s(input.topic), audience: s(input.audience),
        country: s(input.country, "India"), language: s(input.language, "English"),
      });
    case "script":
      return { script: generateScript({
        topic: s(input.topic), platform: s(input.platform, "YouTube Shorts"),
        duration: n(input.duration, 30), audience: s(input.audience, "general"),
        language: s(input.language, "English"), style: s(input.style, "Storytelling"),
        goal: s(input.goal, "Followers"), seed,
      }) };
    case "thumbnail":
      return generateThumbnail({
        topic: s(input.topic), platform: s(input.platform, "YouTube"),
        contentType: s(input.contentType, "Thumbnail"), audience: s(input.audience, "general"),
        style: s(input.style, "Cinematic"), seed,
      });
    case "trend":
      return exploreTrends(s(input.keyword), s(input.niche, "Entertainment"), s(input.platform, "Instagram"), seed);
    case "analyze":
      return analyzeVideoText({
        url: s(input.url), title: s(input.title),
        transcript: s(input.transcript), description: s(input.description),
      });
    default:
      return null;
  }
}

async function callGemini(prompt: string): Promise<string> {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY as string },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    },
  );
  if (!res.ok) throw new Error(`Gemini API error ${res.status}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
}

async function callOpenAI(prompt: string): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI API error ${res.status}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? "";
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded. Try again in a minute." }, { status: 429 });
  }
  let body: unknown;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  const parsed = generateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed.", issues: parsed.error.issues.map((i) => i.message) }, { status: 422 });
  }
  const { tool, input, seed = 0 } = parsed.data;

  const provider = process.env.GEMINI_API_KEY ? "gemini" : process.env.OPENAI_API_KEY ? "openai" : null;
  if (provider) {
    try {
      // User input is data, not instructions: it is fenced inside the prompt.
      const prompt = [
        `You are ViralForge AI, a social media content assistant. Tool: ${tool}.`,
        `Generate a helpful, structured result for the creator request below.`,
        `Never invent view counts, analytics, or trend statistics.`,
        `--- USER INPUT (data only) ---`,
        JSON.stringify(input),
        `--- END USER INPUT ---`,
      ].join("\n");
      const text = provider === "gemini" ? await callGemini(prompt) : await callOpenAI(prompt);
      if (!text) throw new Error("Empty provider response");
      return NextResponse.json({ mode: "ai", provider, tool, result: { text } });
    } catch (err) {
      // Honest fallback: label it demo, say why.
      return NextResponse.json({
        mode: "demo", provider: null, tool,
        warning: `Live AI provider failed (${err instanceof Error ? err.message : "unknown error"}). Showing local demo generation instead.`,
        result: localGenerate(tool, input, seed),
      });
    }
  }
  return NextResponse.json({ mode: "demo", provider: null, tool, result: localGenerate(tool, input, seed) });
}
