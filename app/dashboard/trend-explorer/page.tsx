"use client";
import { useState } from "react";
import { Info } from "lucide-react";
import { NICHES, PLATFORMS, exploreTrends } from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, Field, GenerateButton, PageHead, SaveButton, Select, Skeleton, useGenerate } from "@/components/ui";

type Result = ReturnType<typeof exploreTrends>;

export default function TrendExplorer() {
  const [keyword, setKeyword] = useState("");
  const [niche, setNiche] = useState("Pets");
  const [platform, setPlatform] = useState("Instagram");
  const [seed, setSeed] = useState(0);
  const { loading, result, run } = useGenerate<Result>();
  const go = () => run(() => {
    const r = exploreTrends(keyword, niche, platform, seed);
    setSeed(seed + 1);
    logHistory("Trend Explorer", `${keyword || niche} · ${platform}`, r.expansions[0] ?? "");
    return r;
  });
  return (
    <div>
      <PageHead title="Trend Explorer" sub="Keyword expansion, related topics and angle brainstorming. Live trend data needs official integrations (YouTube Data API / permitted trends provider) — Phase 2." />
      <Card>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Keyword"><input className="field" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g. cute puppy" /></Field>
          <Field label="Niche"><Select ariaLabel="Niche" value={niche} onChange={setNiche} options={NICHES} /></Field>
          <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
        </div>
        <div className="mt-5"><GenerateButton onClick={go} loading={loading} label="Explore" /></div>
      </Card>
      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <div className="space-y-5">
            <div className="flex gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
              <Info size={16} className="mt-0.5 shrink-0" /> {result.note}
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {([["Keyword expansions", result.expansions], ["Related topics", result.relatedTopics], ["Content angles", result.angles]] as const).map(([title, items]) => (
                <Card key={title}>
                  <h3 className="mb-3 font-extrabold">{title}</h3>
                  <ul className="space-y-2 text-sm">
                    {items.map((i) => <li key={i} className="rounded-lg bg-card2 px-3 py-2">{i}</li>)}
                  </ul>
                </Card>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <CopyButton text={[...result.expansions, ...result.relatedTopics].join("\n")} label="Copy keywords" />
              <SaveButton type="trend-research" title={`Trend brainstorm: ${keyword || niche}`} content={JSON.stringify(result, null, 2)} platform={platform} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
