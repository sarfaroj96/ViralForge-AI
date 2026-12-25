"use client";
import { useState } from "react";
import { NICHES, PLATFORMS, generateHashtags, type HashtagPack } from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, Field, GenerateButton, PageHead, SaveButton, Select, Skeleton, useGenerate } from "@/components/ui";

export default function HashtagGenerator() {
  const [platform, setPlatform] = useState("Instagram");
  const [niche, setNiche] = useState("Pets");
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [country, setCountry] = useState("India");
  const [language, setLanguage] = useState("English");
  const [selected, setSelected] = useState<string[]>([]);
  const { loading, result, run } = useGenerate<HashtagPack>();
  const go = () => run(() => {
    const r = generateHashtags({ platform, niche, topic, audience, country, language });
    setSelected(r.all.slice(0, 15));
    logHistory("Hashtags", `${niche} · ${topic} · ${platform}`, r.all.slice(0, 5).join(" "));
    return r;
  });
  const toggle = (t: string) => setSelected(selected.includes(t) ? selected.filter((x) => x !== t) : [...selected, t]);
  const group = (title: string, tags: string[]) => (
    <Card key={title}>
      <h3 className="mb-3 font-extrabold">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <button key={t} onClick={() => toggle(t)} aria-pressed={selected.includes(t)}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${selected.includes(t) ? "grad-bg text-white" : "border border-line bg-card2 text-muted hover:text-fg"}`}>{t}</button>
        ))}
      </div>
    </Card>
  );
  return (
    <div>
      <PageHead title="Hashtag Generator" sub="Grouped by relevance: niche, long-tail, community and broad. No search-volume numbers are invented — tap tags to select your set." />
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
          <Field label="Niche"><Select ariaLabel="Niche" value={niche} onChange={setNiche} options={NICHES} /></Field>
          <Field label="Topic"><input className="field" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. cute puppy" /></Field>
          <Field label="Audience"><input className="field" value={audience} onChange={(e) => setAudience(e.target.value)} /></Field>
          <Field label="Country"><input className="field" value={country} onChange={(e) => setCountry(e.target.value)} /></Field>
          <Field label="Language"><Select ariaLabel="Language" value={language} onChange={setLanguage} options={["English", "Hindi", "Hinglish"]} /></Field>
        </div>
        <div className="mt-5"><GenerateButton onClick={go} loading={loading} label="Generate hashtags" /></div>
      </Card>
      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <div className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              {group("Niche hashtags", result.nicheTags)}
              {group("Long-tail hashtags", result.longTail)}
              {group("Community hashtags", result.community)}
              {group("Broad hashtags (use sparingly)", result.broad)}
            </div>
            <Card>
              <h3 className="mb-2 font-extrabold">Keyword phrases (for captions/titles)</h3>
              <p className="text-sm text-muted">{result.keywords.join(" · ")}</p>
              <p className="mt-4 text-sm"><b>Selected ({selected.length}):</b> {selected.join(" ") || "none"}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <CopyButton text={selected.join(" ")} label="Copy selected" />
                <CopyButton text={result.all.join(" ")} label="Copy all" />
                <SaveButton type="hashtags" title={`Hashtags: ${topic || niche}`} content={selected.join(" ")} platform={platform} />
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
