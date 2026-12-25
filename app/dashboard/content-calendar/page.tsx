"use client";
import { useMemo, useState } from "react";
import { Plus, Sparkles, Trash2 } from "lucide-react";
import { NICHES, PLATFORMS, calendarPlan } from "@/lib/generator";
import { logHistory, useCalendar, type CalendarStatus } from "@/lib/store";
import { Card, EmptyState, ExportButton, Field, GhostButton, PageHead, Select } from "@/components/ui";

const STATUSES: CalendarStatus[] = ["Idea", "Researching", "Ready", "Scheduled", "Published"];
const STATUS_COLOR: Record<CalendarStatus, string> = {
  Idea: "bg-slate-500/20 text-slate-300", Researching: "bg-sky-500/20 text-sky-300",
  Ready: "bg-violet-500/20 text-violet-300", Scheduled: "bg-amber-500/20 text-amber-300",
  Published: "bg-emerald-500/20 text-emerald-300",
};

export default function ContentCalendar() {
  const calendar = useCalendar();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("Facebook");
  const [status, setStatus] = useState<CalendarStatus>("Idea");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [filterPlatform, setFilterPlatform] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [planNiche, setPlanNiche] = useState("Horror");
  const [editingId, setEditingId] = useState<string | null>(null);

  const entries = useMemo(() => calendar.items
    .filter((e) => (filterPlatform === "All" || e.platform === filterPlatform) && (filterStatus === "All" || e.status === filterStatus))
    .sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt)), [calendar.items, filterPlatform, filterStatus]);

  const submit = () => {
    if (!title.trim()) return;
    if (editingId) calendar.update(editingId, { title, content, platform, status, scheduledAt: date });
    else calendar.add({ title, content, platform, status, scheduledAt: date });
    setTitle(""); setContent(""); setEditingId(null);
  };
  const makePlan = (days: number) => {
    let added = 0;
    for (let chunk = 0; added < days; chunk++) {
      for (const item of calendarPlan(planNiche, platform, chunk)) {
        if (added >= days) break;
        const d = new Date(Date.now() + (added) * 86400000);
        calendar.add({ title: item.title, content: item.content, platform: item.platform, status: "Idea", scheduledAt: d.toISOString().slice(0, 10) });
        added++;
      }
    }
    logHistory("Content Calendar", `${days}-day plan · ${planNiche}`, `${added} entries added`);
  };
  const exportText = entries.map((e) => `${e.scheduledAt} | ${e.platform} | ${e.status} | ${e.title}\n${e.content}`).join("\n\n");

  // Simple month strip: next 14 days with entry dots
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(Date.now() + i * 86400000);
    const key = d.toISOString().slice(0, 10);
    return { key, label: d.toLocaleDateString(undefined, { weekday: "short" }), num: d.getDate(), count: calendar.items.filter((e) => e.scheduledAt === key).length };
  });

  return (
    <div>
      <PageHead title="Content Calendar" sub="Plan, track status from Idea to Published, and generate a 7/15/30-day plan. Nothing auto-posts — publishing stays in your hands." />
      <Card className="mb-5">
        <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Next 14 days">
          {days.map((d) => (
            <div key={d.key} className="min-w-[58px] rounded-2xl border border-line bg-card2 px-2 py-3 text-center">
              <p className="text-[11px] font-bold uppercase text-muted">{d.label}</p>
              <p className="text-lg font-extrabold">{d.num}</p>
              <p className="text-[11px] text-accent">{d.count ? `${d.count} post${d.count > 1 ? "s" : ""}` : "—"}</p>
            </div>
          ))}
        </div>
      </Card>
      <div className="grid gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <h3 className="mb-4 font-extrabold">{editingId ? "Edit entry" : "New entry"}</h3>
          <div className="space-y-4">
            <Field label="Title"><input className="field" value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
            <Field label="Caption / prompt / idea"><textarea className="field" rows={3} value={content} onChange={(e) => setContent(e.target.value)} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
              <Field label="Status"><Select ariaLabel="Status" value={status} onChange={(v) => setStatus(v as CalendarStatus)} options={STATUSES} /></Field>
            </div>
            <Field label="Date"><input className="field" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
            <GhostButton onClick={submit}><Plus size={15} /> {editingId ? "Save changes" : "Add to calendar"}</GhostButton>
          </div>
          <hr className="my-6 border-line" />
          <h3 className="mb-3 flex items-center gap-2 font-extrabold"><Sparkles size={16} className="text-primary" /> AI plan generator (demo)</h3>
          <Field label="Plan niche"><Select ariaLabel="Plan niche" value={planNiche} onChange={setPlanNiche} options={NICHES} /></Field>
          <div className="mt-4 flex flex-wrap gap-2">
            {[7, 15, 30].map((d) => <GhostButton key={d} onClick={() => makePlan(d)}>{d}-day plan</GhostButton>)}
          </div>
        </Card>
        <div className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="w-40"><Select ariaLabel="Filter platform" value={filterPlatform} onChange={setFilterPlatform} options={["All", ...PLATFORMS]} /></div>
            <div className="w-44"><Select ariaLabel="Filter status" value={filterStatus} onChange={setFilterStatus} options={["All", ...STATUSES]} /></div>
            <ExportButton filename="content-calendar.txt" text={exportText || "No entries"} />
          </div>
          {entries.length === 0 ? (
            <EmptyState title="No entries match" hint="Add an entry manually or generate a 7-day plan to get started." />
          ) : (
            <ul className="space-y-3">
              {entries.map((e) => (
                <li key={e.id} className="rounded-2xl border border-line bg-card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold">{e.title}</p>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STATUS_COLOR[e.status]}`}>{e.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">{e.scheduledAt} · {e.platform}</p>
                  {e.content && <p className="mt-2 whitespace-pre-line text-sm text-muted">{e.content}</p>}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <div className="w-40">
                      <Select ariaLabel="Change status" value={e.status} onChange={(v) => calendar.update(e.id, { status: v as CalendarStatus })} options={STATUSES} />
                    </div>
                    <GhostButton onClick={() => { setEditingId(e.id); setTitle(e.title); setContent(e.content); setPlatform(e.platform); setStatus(e.status); setDate(e.scheduledAt); }}>Edit</GhostButton>
                    <button aria-label="Delete entry" onClick={() => calendar.remove(e.id)} className="rounded-xl border border-line bg-card2 p-2 text-muted hover:text-pink"><Trash2 size={15} /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
