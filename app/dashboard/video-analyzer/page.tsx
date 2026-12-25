"use client";
import Link from "next/link";
import { useState } from "react";
import { Clapperboard, Info } from "lucide-react";
import { analyzeVideoText } from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, Field, GenerateButton, PageHead, SaveButton, Skeleton, useGenerate } from "@/components/ui";

type Result = ReturnType<typeof analyzeVideoText>;
const LABELS: Record<string, string> = {
  mainTopic: "Main topic", openingHook: "Opening hook", structure: "Story structure",
  emotionalTriggers: "Emotional triggers", cta: "Call to action",
  questionHook: "Question hook", replication: "Replication strategy (without copying)",
};

export default function VideoAnalyzer() {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [transcript, setTranscript] = useState("");
  const [description, setDescription] = useState("");
  const { loading, result, run } = useGenerate<Result>();
  const go = () => run(() => {
    const r = analyzeVideoText({ url, title, transcript, description });
    logHistory("Video Analyzer", title || url, String(r.mainTopic));
    return r;
  });
  const text = result ? Object.entries(result).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(" | ") : v}`).join("\n\n") : "";
  return (
    <div>
      <PageHead title="Viral Video Analyzer" sub="Analyze a reference video from the text you provide — hook, structure, triggers, CTA and a replication strategy that doesn't copy." />
      <div className="mb-5 flex gap-2 rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 text-sm text-sky-200">
        <Info size={16} className="mt-0.5 shrink-0" />
        <span>Honest limit: ViralForge <b>cannot watch a video from its URL alone</b> in demo mode. Paste the title, transcript/captions or description and the analysis uses exactly that — nothing is invented about the video itself.</span>
      </div>
      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Video URL (reference only)"><input className="field" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" /></Field>
          <Field label="Video title"><input className="field" value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        </div>
        <div className="mt-4"><Field label="Transcript / captions"><textarea className="field" rows={5} value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder="Paste what is said/shown, in order…" /></Field></div>
        <div className="mt-4"><Field label="Description / your summary"><textarea className="field" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} /></Field></div>
        <div className="mt-5"><GenerateButton onClick={go} loading={loading} label="Analyze provided text" /></div>
      </Card>
      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(result).filter(([k]) => k !== "honesty" && k !== "variations").map(([k, v]) => (
                <Card key={k}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-accent">{LABELS[k] ?? k}</p>
                  <p className="mt-1.5 text-sm leading-relaxed">{String(v)}</p>
                </Card>
              ))}
            </div>
            <Card>
              <h3 className="mb-3 font-extrabold">5 fresh variations (original, not copies)</h3>
              <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted">
                {(result.variations as string[]).map((v) => <li key={v}>{v}</li>)}
              </ol>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/dashboard/prompt-studio?idea=${encodeURIComponent(title || "original version of the reference video")}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-card2 px-3.5 py-2 text-sm font-semibold hover:border-primary">
                  <Clapperboard size={15} /> Generate original prompt
                </Link>
                <CopyButton text={text} label="Copy analysis" />
                <SaveButton type="video-analysis" title={`Analysis: ${title || url}`} content={text} />
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
