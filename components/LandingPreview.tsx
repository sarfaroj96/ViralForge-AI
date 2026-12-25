"use client";
// Real interactive mini-widgets (local generator), not a screenshot.
import { useState } from "react";
import { Flame, Hash, MessageSquareText, Wand2 } from "lucide-react";
import { generateCaptions, generateHashtags, generateIdeas } from "@/lib/generator";
import { ModeBadge } from "./ui";

export default function LandingPreview() {
  const [niche, setNiche] = useState("Horror");
  const [seed, setSeed] = useState(0);
  const idea = generateIdeas({ niche, keyword: "", platform: "Facebook", language: "English", country: "India", format: "Reels", audience: "general", seed })[0];
  const caption = generateCaptions({ topic: idea.title, description: "", platform: "Facebook", audience: "general", language: "Hinglish", tone: "Suspenseful", goal: "Comments", cta: "Comment", seed });
  const tags = generateHashtags({ platform: "Facebook", niche, topic: idea.title, audience: "", country: "India", language: "English" });
  return (
    <div className="glass floaty rounded-3xl p-5 shadow-2xl shadow-violet-950/50">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold"><span className="grad-bg flex h-8 w-8 items-center justify-center rounded-lg"><Flame size={17} /></span> ViralForge Dashboard</div>
        <ModeBadge />
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {["Horror", "Pets", "Comedy", "Finance"].map((n) => (
          <button key={n} onClick={() => setNiche(n)} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${niche === n ? "grad-bg text-white" : "border border-line bg-card2 text-muted hover:text-fg"}`}>{n}</button>
        ))}
        <button onClick={() => setSeed(seed + 1)} className="inline-flex items-center gap-1 rounded-full border border-line bg-card2 px-3.5 py-1.5 text-sm font-semibold text-accent"><Wand2 size={14} /> New idea</button>
      </div>
      <div className="space-y-3 text-left">
        <div className="rounded-2xl border border-line bg-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Viral idea · {niche}</p>
          <p className="mt-1 font-bold">{idea.title}</p>
          <p className="mt-1 text-sm text-muted">{idea.hook}</p>
        </div>
        <div className="rounded-2xl border border-line bg-card p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-pink"><MessageSquareText size={13} /> Hinglish caption</p>
          <p className="mt-1 whitespace-pre-line text-sm">{caption.captions[0]}</p>
        </div>
        <div className="rounded-2xl border border-line bg-card p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-accent"><Hash size={13} /> Hashtags</p>
          <p className="mt-1 text-sm text-muted">{tags.all.slice(0, 8).join(" ")}</p>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">Live demo widgets — generated in your browser, no fake analytics.</p>
    </div>
  );
}
