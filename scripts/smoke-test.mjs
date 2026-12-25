// Smoke tests for the local generator + API validation.
// Run: npm test   (Node >= 22 type-stripping imports the TS modules directly)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  generateIdeas, generateVideoPrompt, formatVideoPrompt, generateCaptions,
  generateHashtags, generateScript, generateThumbnail, analyzeVideoText,
  exploreTrends, competitorReport, calendarPlan,
} from "../lib/generator.ts";
import { generateRequestSchema } from "../lib/validation.ts";

test("ideas: structured, no invented metrics", () => {
  const ideas = generateIdeas({ niche: "Horror", keyword: "shadow wolf", platform: "Facebook", language: "Hinglish", country: "India", format: "Reels", audience: "18-35" });
  assert.equal(ideas.length, 8);
  for (const i of ideas) {
    assert.ok(i.title && i.hook && i.structure && i.whyItWorks);
    assert.ok(!("views" in i) && !("likes" in i), "must not invent metrics");
  }
});

test("video prompt: scenes cover duration, final+negative prompt present", () => {
  const input = { idea: "A puppy finds a glowing forest", niche: "Pets", platform: "Facebook", duration: 15, aspectRatio: "9:16", style: "Cinematic", language: "Hinglish", audience: "18-35", tone: "Emotional", camera: "Auto", generator: "Google Veo" };
  const v = generateVideoPrompt(input);
  assert.ok(v.scenes.length >= 3);
  assert.ok(v.finalPrompt.includes("9:16"));
  assert.ok(v.negativePrompt.length > 10);
  assert.ok(v.hashtags.length > 0);
  assert.ok(formatVideoPrompt(v, input).includes("FINAL PROMPT"));
});

test("captions: 10/10/5 and Hinglish works", () => {
  const c = generateCaptions({ topic: "shadow wolf", description: "", platform: "Facebook", audience: "18-35", language: "Hinglish", tone: "Suspenseful", goal: "Comments", cta: "Comment" });
  assert.equal(c.captions.length, 10);
  assert.equal(c.hooks.length, 10);
  assert.equal(c.ctas.length, 5);
  assert.ok(c.captions.join(" ").includes("Part"));
});

test("hashtags: grouped, no volume claims", () => {
  const h = generateHashtags({ platform: "Instagram", niche: "Pets", topic: "cute puppy", audience: "", country: "India", language: "English" });
  assert.ok(h.broad.length && h.nicheTags.length && h.longTail.length && h.community.length);
  assert.ok(h.all.every((t) => t.startsWith("#")));
});

test("script, thumbnail, trend, calendar produce content", () => {
  assert.ok(generateScript({ topic: "x", platform: "YouTube Shorts", duration: 30, audience: "", language: "English", style: "Storytelling", goal: "Followers" }).includes("HOOK"));
  const t = generateThumbnail({ topic: "shadow wolf", platform: "YouTube", contentType: "Thumbnail", audience: "", style: "Horror" });
  assert.ok(t.imagePrompt && t.note.includes("No image was generated"));
  assert.ok(exploreTrends("puppy", "Pets", "Instagram").note.includes("NOT live trend data"));
  assert.equal(calendarPlan("Horror", "Facebook").length, 7);
});

test("analyzer is honest about URL-only limits", () => {
  const a = analyzeVideoText({ url: "https://example.com/v", title: "Scary forest part 1", transcript: "Wait for the end. Follow for part 2?", description: "" });
  assert.ok(String(a.honesty).includes("cannot watch"));
  assert.ok(String(a.cta).toLowerCase().includes("follow"));
});

test("competitor report uses only entered data", () => {
  const r = competitorReport({ username: "@x", platform: "Facebook", niche: "Horror", notes: "" }, [{ title: "Part 1", views: 1000 }]);
  assert.ok(r.includes("1,000"));
  assert.ok(r.includes("manually entered"));
});

test("API validation accepts good input, rejects bad", () => {
  assert.ok(generateRequestSchema.safeParse({ tool: "ideas", input: { niche: "Pets" } }).success);
  assert.ok(!generateRequestSchema.safeParse({ tool: "hack", input: {} }).success);
  assert.ok(!generateRequestSchema.safeParse({ tool: "ideas", input: { x: "a".repeat(5000) } }).success);
});
