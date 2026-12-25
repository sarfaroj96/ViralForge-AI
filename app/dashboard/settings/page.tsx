"use client";
import { useState } from "react";
import { Check, KeyRound, ShieldCheck } from "lucide-react";
import { useSettings, type Settings } from "@/lib/store";
import { Card, Field, GenerateButton, PageHead, Select } from "@/components/ui";

export default function SettingsPage() {
  const { settings, save } = useSettings();
  const [draft, setDraft] = useState<Settings | null>(null);
  const [saved, setSaved] = useState(false);
  const current = draft ?? settings;
  const set = (patch: Partial<Settings>) => setDraft({ ...current, ...patch });

  return (
    <div>
      <PageHead title="AI Settings" sub="Choose your provider and defaults. Preferences are stored locally; API keys are never entered or stored in the browser." />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-extrabold">Generation preferences</h3>
          <div className="space-y-4">
            <Field label="AI provider">
              <Select ariaLabel="Provider" value={current.provider} onChange={(v) => set({ provider: v as Settings["provider"] })} options={["demo", "gemini", "openai"]} />
            </Field>
            <Field label="Model name (optional)">
              <input className="field" value={current.model} onChange={(e) => set({ model: e.target.value })} placeholder="gemini-2.0-flash / gpt-4o-mini" />
            </Field>
            <Field label="Default output language">
              <Select ariaLabel="Language" value={current.language} onChange={(v) => set({ language: v })} options={["English", "Hindi", "Hinglish"]} />
            </Field>
            <Field label={`Creativity: ${current.creativity.toFixed(2)}`}>
              <input type="range" min="0" max="1" step="0.05" value={current.creativity} onChange={(e) => set({ creativity: Number(e.target.value) })} className="w-full accent-violet-500" aria-label="Creativity" />
            </Field>
            <Field label="Default prompt style">
              <Select ariaLabel="Default style" value={current.defaultStyle} onChange={(v) => set({ defaultStyle: v })} options={["Cinematic", "Realistic", "Emotional", "Horror", "Funny", "Viral Storytelling"]} />
            </Field>
            <GenerateButton label={saved ? "Saved ✓" : "Save settings"} onClick={() => { save(current); setSaved(true); setTimeout(() => setSaved(false), 1800); }} />
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 flex items-center gap-2 font-extrabold"><KeyRound size={17} className="text-accent" /> Connect live AI (server-side)</h3>
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
            <li>Get a key from Google AI Studio (Gemini) or OpenAI.</li>
            <li>Copy <code className="rounded bg-card2 px-1.5 py-0.5 text-fg">.env.example</code> to <code className="rounded bg-card2 px-1.5 py-0.5 text-fg">.env.local</code> in the project root.</li>
            <li>Set <code className="rounded bg-card2 px-1.5 py-0.5 text-fg">GEMINI_API_KEY=…</code> or <code className="rounded bg-card2 px-1.5 py-0.5 text-fg">OPENAI_API_KEY=…</code> (on Vercel: Project → Settings → Environment Variables).</li>
            <li>Restart/redeploy. <code className="rounded bg-card2 px-1.5 py-0.5 text-fg">/api/generate</code> then labels results <b className="text-fg">AI-GENERATED</b>; without a key it stays <b className="text-fg">DEMO</b>.</li>
          </ol>
          <div className="mt-5 flex gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <ShieldCheck size={16} className="mt-0.5 shrink-0" />
            <span>Keys live only in server environment variables. They are never sent to the browser, never stored in localStorage, and never committed to Git (<code>.env*</code> is gitignored).</span>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Check size={15} className="text-emerald-400" /> Current status: Demo generator active (no key detected from the browser — by design).</p>
        </Card>
      </div>
    </div>
  );
}
