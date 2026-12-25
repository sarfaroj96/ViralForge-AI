"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PLATFORMS, generateCaptions, type CaptionPack } from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, Field, GenerateButton, PageHead, SaveButton, Select, Skeleton, useGenerate } from "@/components/ui";

function Lab() {
  const params = useSearchParams();
  const [topic, setTopic] = useState(params.get("topic") ?? "");
  const [description, setDescription] = useState("");
  const [platform, setPlatform] = useState("Facebook");
  const [audience, setAudience] = useState("18-35");
  const [language, setLanguage] = useState("Hinglish");
  const [tone, setTone] = useState("Emotional");
  const [goal, setGoal] = useState("Comments");
  const [cta, setCta] = useState("Comment");
  const [seed, setSeed] = useState(0);
  const { loading, result, run } = useGenerate<CaptionPack>();
  const go = () => run(() => {
    const r = generateCaptions({ topic, description, platform, audience, language, tone, goal, cta, seed });
    setSeed(seed + 1);
    logHistory("Caption Lab", `${topic} · ${platform} · ${language}`, r.captions[0]);
    return r;
  });
  return (
    <div>
      <PageHead title="Caption & Hook Lab" sub="10 captions, 10 opening hooks and 5 CTAs — platform, tone and language aware, including Hindi/Hinglish." />
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Topic"><input className="field" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. puppy finds magical forest" /></Field>
          <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
          <Field label="Language"><Select ariaLabel="Language" value={language} onChange={setLanguage} options={["English", "Hindi", "Hinglish"]} /></Field>
          <Field label="Tone"><Select ariaLabel="Tone" value={tone} onChange={setTone} options={["Funny", "Emotional", "Professional", "Inspirational", "Storytelling", "Suspenseful", "Educational", "Casual", "Premium", "Sales-focused"]} /></Field>
          <Field label="Audience"><input className="field" value={audience} onChange={(e) => setAudience(e.target.value)} /></Field>
          <Field label="Goal"><Select ariaLabel="Goal" value={goal} onChange={setGoal} options={["Comments", "Shares", "Saves", "Followers", "Sales"]} /></Field>
          <Field label="CTA type"><Select ariaLabel="CTA" value={cta} onChange={setCta} options={["Comment", "Follow", "Share", "Save", "DM"]} /></Field>
        </div>
        <div className="mt-4"><Field label="Content description (optional)"><textarea className="field" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} /></Field></div>
        <div className="mt-5"><GenerateButton onClick={go} loading={loading} label="Generate captions" /></div>
      </Card>
      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              {result.captions.map((c, i) => (
                <Card key={i}>
                  <p className="whitespace-pre-line text-sm leading-relaxed">{c}</p>
                  <div className="mt-3 flex gap-2"><CopyButton text={c} /><SaveButton type="caption" title={c.split("\n")[0]} content={c} platform={platform} /></div>
                </Card>
              ))}
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <Card><h3 className="mb-3 font-extrabold">10 hooks</h3><ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted">{result.hooks.map((h) => <li key={h}>{h}</li>)}</ol></Card>
              <Card><h3 className="mb-3 font-extrabold">5 CTAs</h3><ul className="space-y-1.5 text-sm text-muted">{result.ctas.map((c) => <li key={c}>{c}</li>)}</ul></Card>
              <Card>
                <h3 className="mb-3 font-extrabold">Versions</h3>
                <p className="text-sm"><b>Short:</b> {result.short}</p>
                <p className="mt-2 whitespace-pre-line text-sm"><b>Long:</b> {result.long}</p>
                <p className="mt-2 text-sm text-muted"><b>SEO:</b> {result.seo}</p>
              </Card>
            </div>
            <div className="flex flex-wrap gap-2">
              <CopyButton text={result.captions.join("\n\n---\n\n")} label="Copy all captions" />
              <SaveButton type="caption-pack" title={`Captions: ${topic}`} content={result.captions.join("\n\n")} platform={platform} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default function CaptionLab() { return <Suspense fallback={<Skeleton />}><Lab /></Suspense>; }
