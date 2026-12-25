"use client";
import { useState } from "react";
import { Check, Copy, Download, Save, Sparkles } from "lucide-react";
import { saveContent } from "@/lib/store";

export function ModeBadge({ mode = "demo" }: { mode?: "demo" | "ai" | "real" }) {
  const map = {
    demo: ["DEMO / LOCAL GENERATOR", "bg-amber-500/15 text-amber-300 border-amber-500/30"],
    ai: ["AI-GENERATED", "bg-violet-500/15 text-violet-300 border-violet-500/30"],
    real: ["REAL DATA", "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"],
  } as const;
  const [label, cls] = map[mode];
  return <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${cls}`}>{label}</span>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-card p-5 ${className}`}>{children}</div>;
}

export function PageHead({ title, sub, mode = "demo" }: { title: string; sub: string; mode?: "demo" | "ai" | "real" }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">{sub}</p>
      </div>
      <ModeBadge mode={mode} />
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="lbl">{label}</label>
      {children}
    </div>
  );
}

export function Select({ value, onChange, options, ariaLabel }: { value: string; onChange: (v: string) => void; options: readonly string[]; ariaLabel?: string }) {
  return (
    <select aria-label={ariaLabel} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

export function GenerateButton({ onClick, loading, label = "Generate" }: { onClick: () => void; loading?: boolean; label?: string }) {
  return (
    <button onClick={onClick} disabled={loading} className="grad-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-bold text-white shadow-lg shadow-violet-900/40 transition hover:opacity-90 disabled:opacity-60">
      <Sparkles size={17} /> {loading ? "Generating…" : label}
    </button>
  );
}

export function GhostButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-card2 px-3.5 py-2 text-sm font-semibold text-fg transition hover:border-primary">
      {children}
    </button>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <GhostButton onClick={async () => { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); }}>
      {done ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />} {done ? "Copied" : label}
    </GhostButton>
  );
}

export function SaveButton({ type, title, content, platform = "" }: { type: string; title: string; content: string; platform?: string }) {
  const [done, setDone] = useState(false);
  return (
    <GhostButton onClick={() => { saveContent(type, title, content, platform); setDone(true); setTimeout(() => setDone(false), 1600); }}>
      {done ? <Check size={15} className="text-emerald-400" /> : <Save size={15} />} {done ? "Saved" : "Save"}
    </GhostButton>
  );
}

export function ExportButton({ filename, text }: { filename: string; text: string }) {
  return (
    <GhostButton onClick={() => {
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = filename; a.click();
      URL.revokeObjectURL(a.href);
    }}>
      <Download size={15} /> Export .txt
    </GhostButton>
  );
}

export function Skeleton() {
  return (
    <div className="space-y-3" aria-label="Loading">
      <div className="skeleton h-6 w-2/3" /><div className="skeleton h-24 w-full" /><div className="skeleton h-24 w-5/6" />
    </div>
  );
}

export function EmptyState({ title, hint, action }: { title: string; hint: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-card/60 p-8 text-center">
      <p className="font-bold">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-muted">{hint}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/** Simulated short delay so skeleton states are visible; generation itself is instant/local. */
export function useGenerate<T>() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<T | null>(null);
  const run = (fn: () => T) => {
    setLoading(true);
    setTimeout(() => { setResult(fn()); setLoading(false); }, 450);
  };
  return { loading, result, setResult, run };
}
