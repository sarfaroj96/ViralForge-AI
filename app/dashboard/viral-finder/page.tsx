"use client";
import Link from "next/link";
import { useState } from "react";
import { Clapperboard, Captions, RefreshCw } from "lucide-react";
import { FORMATS, NICHES, PLATFORMS, generateIdeas, type ContentIdea } from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, Field, GenerateButton, GhostButton, PageHead, SaveButton, Select, Skeleton, useGenerate } from "@/components/ui";

export default function ViralFinder() {
  const [niche, setNiche] = useState("Horror");
  const [keyword, setKeyword] = useState("");
  const [platform, setPlatform] = useState("Facebook");
  const [language, setLanguage] = useState("Hinglish");
  const [country, setCountry] = useState("India");
  const [format, setFormat] = useState("Reels");
  const [audience, setAudience] = useState("18-35");
  const [seed, setSeed] = useState(0);
  const { loading, result, run } = useGenerate<ContentIdea[]>();

  const go = (s = seed) => run(() => {
    const ideas = generateIdeas({ niche, keyword, platform, language, country, format, audience, seed: s });
    logHistory("Viral Finder", `${niche} · ${keyword || "no keyword"} · ${platform}`, ideas[0]?.title ?? "");
    return ideas;
  });

  return (
    <div>
      <PageHead title="Viral Finder" sub="AI-style idea discovery from your niche + keyword. These are generated ideas with proven structures — not live trend data, and no view/like numbers are invented." />
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Niche"><Select ariaLabel="Niche" value={niche} onChange={setNiche} options={NICHES} /></Field>
          <Field label="Keyword"><input className="field" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g. shadow wolf" /></Field>
          <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
          <Field label="Format"><Select ariaLabel="Format" value={format} onChange={setFormat} options={FORMATS} /></Field>
          <Field label="Language"><Select ariaLabel="Language" value={language} onChange={setLanguage} options={["English", "Hindi", "Hinglish"]} /></Field>
          <Field label="Country"><input className="field" value={country} onChange={(e) => setCountry(e.target.value)} /></Field>
          <Field label="Audience"><input className="field" value={audience} onChange={(e) => setAudience(e.target.value)} /></Field>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <GenerateButton onClick={() => go()} loading={loading} label="Discover ideas" />
          <GhostButton onClick={() => { const s = seed + 1; setSeed(s); go(s); }}><RefreshCw size={15} /> Fresh set</GhostButton>
        </div>
      </Card>

      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <div className="grid gap-4 md:grid-cols-2">
            {result.map((idea, i) => (
              <Card key={i} className="card-hover">
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">{idea.niche} · {idea.platform} · {idea.format} · AI-generated idea</p>
                <h3 className="mt-1.5 font-extrabold">{idea.title}</h3>
                <p className="mt-1 text-sm text-accent">“{idea.hook}”</p>
                <p className="mt-2 text-sm text-muted"><b className="text-fg">Structure:</b> {idea.structure}</p>
                <p className="mt-1.5 text-sm text-muted"><b className="text-fg">Why it can work:</b> {idea.whyItWorks}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <SaveButton type="idea" title={idea.title} content={`Hook: ${idea.hook}\nStructure: ${idea.structure}\nWhy: ${idea.whyItWorks}`} platform={idea.platform} />
                  <CopyButton text={`${idea.title}\n${idea.hook}`} />
                  <Link href={`/dashboard/prompt-studio?idea=${encodeURIComponent(idea.title)}&niche=${encodeURIComponent(idea.niche)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-card2 px-3.5 py-2 text-sm font-semibold hover:border-primary">
                    <Clapperboard size={15} /> Video prompt
                  </Link>
                  <Link href={`/dashboard/caption-lab?topic=${encodeURIComponent(idea.title)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-card2 px-3.5 py-2 text-sm font-semibold hover:border-primary">
                    <Captions size={15} /> Captions
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
