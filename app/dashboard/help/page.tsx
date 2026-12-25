"use client";
import Link from "next/link";
import { Card, PageHead } from "@/components/ui";

const FAQS: [string, string][] = [
  ["What do DEMO / AI-GENERATED / REAL DATA mean?", "DEMO = built-in local generator, works offline, no live data. AI-GENERATED = a real Gemini/OpenAI response using a server-side key. REAL DATA = numbers fetched from an official platform API. Phase 1 ships DEMO by default; the other two switch on with keys/integrations."],
  ["How do I make my first video?", "Viral Finder → pick an idea → 'Video prompt' → Prompt Studio generates the full package → paste the final prompt into Veo/Kling/Runway → use the caption + hashtags when posting."],
  ["Where is my data stored?", "In this browser (localStorage) in demo mode. Clearing browser data deletes it — export important items. Phase 2 moves storage to Supabase with Row Level Security."],
  ["How do I connect Gemini or OpenAI?", "AI Settings page has step-by-step instructions. Keys go in server environment variables only — never in the browser."],
  ["Can it post to my Facebook page automatically?", "No. Phase 1 is research + creation + planning. Publishing needs official platform APIs and your explicit permission (Phase 2)."],
  ["Is the competitor data scraped?", "No. You enter what you observe on public posts; reports are built only from your entries."],
];

export default function Help() {
  return (
    <div>
      <PageHead title="Help Center" sub="Quick answers and the fastest path to your first post." />
      <div className="grid gap-4 md:grid-cols-2">
        {FAQS.map(([q, a]) => (
          <Card key={q}><h3 className="font-extrabold">{q}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{a}</p></Card>
        ))}
      </div>
      <Card className="mt-5">
        <h3 className="font-extrabold">Start here</h3>
        <p className="mt-2 text-sm text-muted">
          <Link href="/dashboard/viral-finder" className="font-bold text-accent">1. Viral Finder</Link> →{" "}
          <Link href="/dashboard/prompt-studio" className="font-bold text-accent">2. Prompt Studio</Link> →{" "}
          <Link href="/dashboard/caption-lab" className="font-bold text-accent">3. Caption Lab</Link> →{" "}
          <Link href="/dashboard/content-calendar" className="font-bold text-accent">4. Calendar</Link>
        </p>
      </Card>
    </div>
  );
}
