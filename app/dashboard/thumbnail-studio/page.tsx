"use client";
import { useState } from "react";
import { PLATFORMS, generateThumbnail } from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, Field, GenerateButton, PageHead, SaveButton, Select, Skeleton, useGenerate } from "@/components/ui";

const LABELS: Record<string, string> = {
  concept: "Concept", mainText: "Main text", background: "Background",
  composition: "Composition", colors: "Colour palette", lighting: "Lighting",
  expression: "Expression", imagePrompt: "AI image prompt", note: "Note",
};

export default function ThumbnailStudio() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [contentType, setContentType] = useState("Thumbnail");
  const [audience, setAudience] = useState("18-35");
  const [style, setStyle] = useState("Cinematic");
  const [seed, setSeed] = useState(0);
  const { loading, result, run } = useGenerate<Record<string, string>>();
  const go = () => run(() => {
    const r = generateThumbnail({ topic, platform, contentType, audience, style, seed });
    setSeed(seed + 1);
    logHistory("Thumbnail Studio", `${topic} · ${platform}`, r.mainText);
    return r;
  });
  return (
    <div>
      <PageHead title="Thumbnail Studio" sub="Thumbnail and cover concepts with composition, colours and a ready AI image prompt. Prompt-only — no image is faked." />
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Topic"><input className="field" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. girl meets shadow wolf" /></Field>
          <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
          <Field label="Content type"><Select ariaLabel="Content type" value={contentType} onChange={setContentType} options={["Thumbnail", "Reels cover", "Instagram post", "Pinterest Pin", "Facebook post"]} /></Field>
          <Field label="Visual style"><Select ariaLabel="Style" value={style} onChange={setStyle} options={["Cinematic", "Realistic", "Horror", "Fantasy", "Bright & Bold", "Minimal"]} /></Field>
          <Field label="Audience"><input className="field" value={audience} onChange={(e) => setAudience(e.target.value)} /></Field>
        </div>
        <div className="mt-5"><GenerateButton onClick={go} loading={loading} label="Generate concept" /></div>
      </Card>
      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <div className="space-y-5">
            {/* Concept mock built from the generated palette/text — a layout preview, not a generated image */}
            <div className="relative mx-auto flex aspect-video max-w-xl items-center overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-violet-900 via-sidebar to-sky-900 p-8">
              <div>
                <p className="text-3xl font-black uppercase leading-tight drop-shadow md:text-4xl">{result.mainText.replace(/["—].*/g, "")}</p>
                <p className="mt-2 text-sm text-white/70">Layout preview only — generate the real image with the prompt below.</p>
              </div>
              <div aria-hidden className="absolute -right-8 bottom-0 h-44 w-44 rounded-full bg-pink-500/30 blur-2xl" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(result).map(([k, v]) => (
                <Card key={k}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-accent">{LABELS[k] ?? k}</p>
                  <p className="mt-1.5 text-sm leading-relaxed">{v}</p>
                  {k === "imagePrompt" && <div className="mt-3"><CopyButton text={v} label="Copy image prompt" /></div>}
                </Card>
              ))}
            </div>
            <SaveButton type="thumbnail-concept" title={`Thumbnail: ${topic}`} content={Object.entries(result).map(([k, v]) => `${LABELS[k] ?? k}: ${v}`).join("\n\n")} platform={platform} />
          </div>
        )}
      </div>
    </div>
  );
}
