"use client";
import { CheckCircle2, Clock } from "lucide-react";
import { Card, PageHead } from "@/components/ui";

const ITEMS = [
  ["Local Demo Generator", "Active", true, "All tools work offline with clearly-labeled demo generation."],
  ["Gemini API", "Ready — add GEMINI_API_KEY", false, "Server-side via /api/generate. Results labeled AI-GENERATED."],
  ["OpenAI API", "Ready — add OPENAI_API_KEY", false, "Server-side via /api/generate. Results labeled AI-GENERATED."],
  ["Supabase Auth + Database", "Schema ready", false, "Run supabase/migrations/0001_init.sql, set NEXT_PUBLIC_SUPABASE_* env vars. RLS included."],
  ["YouTube Data API", "Phase 2", false, "Real trend/video data, labeled REAL DATA. Needs YOUTUBE_API_KEY."],
  ["Google Trends provider", "Phase 2", false, "Permitted data provider only — no scraping."],
  ["Platform publishing APIs", "Phase 2", false, "Official APIs + your permission only. Nothing auto-posts today."],
  ["Payments (Stripe / Indian gateways)", "Phase 2", false, "Billing architecture only in Phase 1 — no fake checkout."],
] as const;

export default function Integrations() {
  return (
    <div>
      <PageHead title="API Integrations" sub="Honest status of every integration. Nothing here pretends to be connected when it isn't." />
      <div className="grid gap-4 md:grid-cols-2">
        {ITEMS.map(([name, status, active, desc]) => (
          <Card key={name}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-extrabold">{name}</h3>
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${active ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                {active ? <CheckCircle2 size={12} /> : <Clock size={12} />} {status}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted">{desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
