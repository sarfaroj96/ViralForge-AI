"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RefreshCw, Scissors, Expand, Clapperboard } from "lucide-react";
import {
  NICHES, PLATFORMS, formatVideoPrompt, generateVideoPrompt,
  type PromptInput, type VideoPrompt,
} from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, ExportButton, Field, GenerateButton, GhostButton, PageHead, SaveButton, Select, Skeleton } from "@/components/ui";

const STYLES = ["Cinematic", "Realistic", "Emotional", "Horror", "Funny", "Viral Storytelling", "Fantasy", "Documentary", "Animation", "Commercial", "Product Showcase", "POV Video"];
const GENERATORS = ["Google Veo", "OpenAI Sora", "Kling", "Runway", "Generic AI Video Generator"];

function Studio() {
  const params = useSearchParams();
  const [idea, setIdea] = useState(params.get("idea") ?? "An abandoned puppy finds a glowing magical forest");
  const [niche, setNiche] = useState(params.get("niche") ?? "Pets");
  const [platform, setPlatform] = useState("Facebook");
  const [duration, setDuration] = useState("15");
  const [aspectRatio, setAspectRatio] = useState("9:16");
  const [style, setStyle] = useState("Cinematic");
  const [language, setLanguage] = useState("Hinglish");
  const [audience, setAudience] = useState("18-35");
  const [tone, setTone] = useState("Emotional");
  const [camera, setCamera] = useState("Auto");
  const [generator, setGenerator] = useState("Google Veo");
  const [seed, setSeed] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VideoPrompt | null>(null);
  const [variants, setVariants] = useState<VideoPrompt[]>([]);
  const [view, setView] = useState<"full" | "short" | "expanded">("full");

  const input = (s = seed, styleOverride?: string): PromptInput => ({
    idea, niche, platform, duration: Number(duration), aspectRatio,
    style: styleOverride ?? style, language, audience, tone, camera, generator, seed: s,
  });
  const go = (s = seed, styleOverride?: string) => {
    setLoading(true); setVariants([]); setView("full");
    setTimeout(() => {
      const v = generateVideoPrompt(input(s, styleOverride));
      setResult(v); setLoading(false);
      logHistory("Prompt Studio", `${idea} · ${generator} · ${duration}s`, v.title);
    }, 450);
  };
  const makeVariants = () => {
    setVariants([1, 2, 3, 4, 5].map((i) => generateVideoPrompt(input(seed + i * 3))));
  };
  const text = result ? formatVideoPrompt(result, input()) : "";
  const shownText = !result ? "" : view === "short"
    ? `FINAL PROMPT\n${result.finalPrompt}\n\nNEGATIVE\n${result.negativePrompt}\n\nCAPTION\n${result.caption}\n${result.hashtags.join(" ")}`
    : view === "expanded"
      ? text + `\n\nCONTINUITY NOTES\n- Reuse the exact character description in every generation.\n- Generate scenes in order; use the last frame of scene N as reference for scene N+1 where ${generator} supports it.\n- Keep one colour grade across scenes; match lighting direction.\n- Generate 2 takes per scene, pick the cleanest motion.`
      : text;

  return (
    <div>
      <PageHead title="AI Prompt Studio" sub="Turn one idea into a complete, scene-by-scene AI video prompt package — concept, hook, timing, camera, sound, caption and hashtags." />
      <Card>
        <Field label="Video idea">
          <textarea className="field" rows={2} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="e.g. A girl and a shadow wolf meet in a foggy forest" />
        </Field>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Niche"><Select ariaLabel="Niche" value={niche} onChange={setNiche} options={NICHES} /></Field>
          <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
          <Field label="Duration"><Select ariaLabel="Duration" value={duration} onChange={setDuration} options={["10", "15", "30", "60"]} /></Field>
          <Field label="Aspect ratio"><Select ariaLabel="Aspect ratio" value={aspectRatio} onChange={setAspectRatio} options={["9:16", "16:9", "1:1", "4:5"]} /></Field>
          <Field label="Visual style"><Select ariaLabel="Style" value={style} onChange={setStyle} options={STYLES} /></Field>
          <Field label="Language"><Select ariaLabel="Language" value={language} onChange={setLanguage} options={["English", "Hindi", "Hinglish", "No dialogue"]} /></Field>
          <Field label="Tone"><Select ariaLabel="Tone" value={tone} onChange={setTone} options={["Emotional", "Suspenseful", "Funny", "Inspirational", "Dark", "Wholesome"]} /></Field>
          <Field label="Audience"><input className="field" value={audience} onChange={(e) => setAudience(e.target.value)} /></Field>
          <Field label="Camera"><Select ariaLabel="Camera" value={camera} onChange={setCamera} options={["Auto", "Slow push-in", "Handheld follow", "POV", "Orbit shot", "Drone reveal", "Static tripod"]} /></Field>
          <Field label="AI generator"><Select ariaLabel="Generator" value={generator} onChange={setGenerator} options={GENERATORS} /></Field>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <GenerateButton onClick={() => go()} loading={loading} label="Generate prompt package" />
          <GhostButton onClick={() => { const s = seed + 1; setSeed(s); go(s); }}><RefreshCw size={15} /> Regenerate</GhostButton>
          <GhostButton onClick={() => go(seed, "Cinematic")}><Clapperboard size={15} /> More cinematic</GhostButton>
          <GhostButton onClick={() => go(seed, "Realistic")}>More realistic</GhostButton>
          <GhostButton onClick={makeVariants}>5 variations</GhostButton>
        </div>
      </Card>

      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <div className="space-y-5">
            <Card>
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Concept</p>
              <p className="mt-1 font-semibold">{result.concept}</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-pink">Opening hook</p>
              <p className="mt-1">{result.hook}</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-line text-muted"><th className="py-2 pr-3">Time</th><th className="py-2 pr-3">Visual</th><th className="py-2 pr-3">Camera</th><th className="py-2">Audio</th></tr></thead>
                  <tbody>
                    {result.scenes.map((s) => (
                      <tr key={s.time} className="border-b border-line/60 align-top">
                        <td className="whitespace-nowrap py-2.5 pr-3 font-bold text-accent">{s.time}</td>
                        <td className="py-2.5 pr-3">{s.visual}</td>
                        <td className="py-2.5 pr-3 text-muted">{s.camera}</td>
                        <td className="py-2.5 text-muted">{s.audio}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <Card>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-extrabold">Full prompt package</h3>
                <div className="flex gap-2">
                  <GhostButton onClick={() => setView("short")}><Scissors size={14} /> Shorten</GhostButton>
                  <GhostButton onClick={() => setView("full")}>Standard</GhostButton>
                  <GhostButton onClick={() => setView("expanded")}><Expand size={14} /> Expand</GhostButton>
                </div>
              </div>
              <pre className="wrap rounded-2xl bg-sidebar p-4 text-sm leading-relaxed">{shownText}</pre>
              <div className="mt-4 flex flex-wrap gap-2">
                <CopyButton text={result.finalPrompt} label="Copy final prompt" />
                <CopyButton text={shownText} label="Copy all" />
                <SaveButton type="video-prompt" title={result.title} content={text} platform={platform} />
                <ExportButton filename="viralforge-prompt.txt" text={text} />
              </div>
            </Card>
            {variants.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2">
                {variants.map((v, i) => (
                  <Card key={i}>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-accent">Variation {i + 1}</p>
                    <p className="mt-1 text-sm">{v.concept}</p>
                    <p className="mt-2 text-sm text-muted">Ending: {v.ending}</p>
                    <div className="mt-3 flex gap-2">
                      <CopyButton text={v.finalPrompt} label="Copy prompt" />
                      <SaveButton type="video-prompt" title={`${v.title} (v${i + 1})`} content={formatVideoPrompt(v, input())} platform={platform} />
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PromptStudio() {
  return <Suspense fallback={<Skeleton />}><Studio /></Suspense>;
}
