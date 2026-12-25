"use client";
import Link from "next/link";
import {
  CalendarDays, Captions, Clapperboard, FolderOpen, Hash, History,
  Search, Sparkles, Swords,
} from "lucide-react";
import {
  loadSampleData, useCalendar, useDemoUser, useHistory, useProjects, useSaved,
} from "@/lib/store";
import { Card, EmptyState, GhostButton, ModeBadge } from "@/components/ui";

const QUICK = [
  [Search, "Viral Finder", "/dashboard/viral-finder", "Find your next idea"],
  [Clapperboard, "AI Prompt Studio", "/dashboard/prompt-studio", "Video prompts for Veo/Kling"],
  [Captions, "Caption & Hook Lab", "/dashboard/caption-lab", "Hindi/Hinglish included"],
  [Hash, "Hashtag Generator", "/dashboard/hashtag-generator", "Grouped hashtag sets"],
  [Swords, "Competitor Analyzer", "/dashboard/competitor-analyzer", "Manual tracking + strategy"],
  [CalendarDays, "Content Calendar", "/dashboard/content-calendar", "Plan 7 days in one click"],
] as const;

export default function DashboardHome() {
  const { user } = useDemoUser();
  const projects = useProjects();
  const saved = useSaved();
  const calendar = useCalendar();
  const history = useHistory();
  const stats = [
    ["Projects", projects.items.length],
    ["Saved items", saved.items.length],
    ["Calendar entries", calendar.items.length],
    ["Generations (local)", history.items.length],
  ] as const;
  const max = Math.max(1, ...stats.map(([, v]) => v));

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Welcome{user ? `, ${user.name}` : ""} 👋</h1>
          <p className="mt-1 text-muted">Discover trends. Create viral content. Grow faster.</p>
        </div>
        <ModeBadge />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <Card key={label}>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
            <p className="mt-1 text-3xl font-extrabold">{value}</p>
            <div className="mt-3 h-1.5 rounded-full bg-card2">
              <div className="grad-bg h-full rounded-full" style={{ width: `${(value / max) * 100}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted">From your local data only</p>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 mt-9 flex items-center gap-2 text-lg font-extrabold"><Sparkles size={18} className="text-primary" /> Quick actions</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK.map(([Icon, title, href, desc]) => (
          <Link key={href} href={href} className="card-hover rounded-2xl border border-line bg-card p-5">
            <span className="grad-bg flex h-10 w-10 items-center justify-center rounded-xl"><Icon size={18} /></span>
            <p className="mt-3 font-bold">{title}</p>
            <p className="text-sm text-muted">{desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-9 grid gap-5 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 flex items-center gap-2 font-extrabold"><FolderOpen size={17} className="text-accent" /> Recent projects & saved</h3>
          {projects.items.length === 0 && saved.items.length === 0 ? (
            <EmptyState title="Nothing here yet" hint="Generate something and hit Save, or load clearly-labeled sample data to explore."
              action={<GhostButton onClick={loadSampleData}>Load sample data (demo)</GhostButton>} />
          ) : (
            <ul className="space-y-2.5 text-sm">
              {projects.items.slice(0, 4).map((p) => (
                <li key={p.id} className="rounded-xl bg-card2 px-3.5 py-2.5"><b>{p.title}</b> <span className="text-muted">· {p.niche} · {p.platform}</span></li>
              ))}
              {saved.items.slice(0, 4).map((s) => (
                <li key={s.id} className="rounded-xl bg-card2 px-3.5 py-2.5"><span className="text-accent">{s.contentType}</span> · {s.title}</li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <h3 className="mb-3 flex items-center gap-2 font-extrabold"><History size={17} className="text-pink" /> Recent generations</h3>
          {history.items.length === 0 ? (
            <EmptyState title="No generations yet" hint="Your tool usage history will appear here (stored locally)." />
          ) : (
            <ul className="space-y-2.5 text-sm">
              {history.items.slice(0, 6).map((h) => (
                <li key={h.id} className="rounded-xl bg-card2 px-3.5 py-2.5">
                  <b>{h.toolType}</b> <span className="text-muted">· {new Date(h.createdAt).toLocaleString()} · {h.mode}</span>
                  <p className="truncate text-muted">{h.inputSummary}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
