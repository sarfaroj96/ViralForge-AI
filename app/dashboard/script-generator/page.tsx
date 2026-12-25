"use client";
import { useState } from "react";
import { generateScript } from "@/lib/generator";
import { logHistory } from "@/lib/store";
import { Card, CopyButton, ExportButton, Field, GenerateButton, PageHead, SaveButton, Select, Skeleton, useGenerate } from "@/components/ui";

export default function ScriptGenerator() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("YouTube Shorts");
  const [duration, setDuration] = useState("30");
  const [audience, setAudience] = useState("18-35");
  const [language, setLanguage] = useState("Hinglish");
  const [style, setStyle] = useState("Storytelling");
  const [goal, setGoal] = useState("Followers");
  const { loading, result, run } = useGenerate<string>();
  const go = () => run(() => {
    const r = generateScript({ topic, platform, duration: Number(duration), audience, language, style, goal });
    logHistory("Script Generator", `${topic} · ${platform}`, r.split("\n")[0]);
    return r;
  });
  return (
    <div>
      <PageHead title="Script Generator" sub="Timestamped scene scripts with voiceover, visual directions and one clear CTA — Shorts, Reels, TikTok or long-form." />
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Topic"><input className="field" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. shadow wolf part 2" /></Field>
          <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={["YouTube Shorts", "Instagram Reels", "Facebook Reels", "TikTok", "YouTube Long Form"]} /></Field>
          <Field label="Duration (sec)"><Select ariaLabel="Duration" value={duration} onChange={setDuration} options={["15", "30", "60", "480", "600"]} /></Field>
          <Field label="Style"><Select ariaLabel="Style" value={style} onChange={setStyle} options={["Storytelling", "Educational", "Funny", "Suspenseful", "Motivational"]} /></Field>
          <Field label="Audience"><input className="field" value={audience} onChange={(e) => setAudience(e.target.value)} /></Field>
          <Field label="Language"><Select ariaLabel="Language" value={language} onChange={setLanguage} options={["English", "Hindi", "Hinglish"]} /></Field>
          <Field label="Goal"><Select ariaLabel="Goal" value={goal} onChange={setGoal} options={["Followers", "Comments", "Shares", "Sales", "Watch time"]} /></Field>
        </div>
        <div className="mt-5"><GenerateButton onClick={go} loading={loading} label="Generate script" /></div>
      </Card>
      <div className="mt-6">
        {loading && <Skeleton />}
        {result && !loading && (
          <Card>
            <pre className="wrap rounded-2xl bg-sidebar p-4 text-sm leading-relaxed">{result}</pre>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyButton text={result} />
              <SaveButton type="script" title={`Script: ${topic}`} content={result} platform={platform} />
              <ExportButton filename="viralforge-script.txt" text={result} />
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
