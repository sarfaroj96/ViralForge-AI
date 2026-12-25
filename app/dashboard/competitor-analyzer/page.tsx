"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { NICHES, PLATFORMS, competitorReport } from "@/lib/generator";
import { logHistory, useCompetitorPosts, useCompetitors } from "@/lib/store";
import { Card, CopyButton, EmptyState, ExportButton, Field, GenerateButton, GhostButton, PageHead, SaveButton, Select } from "@/components/ui";

export default function CompetitorAnalyzer() {
  const competitors = useCompetitors();
  const posts = useCompetitorPosts();
  const [username, setUsername] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const [platform, setPlatform] = useState("Facebook");
  const [niche, setNiche] = useState("Horror");
  const [notes, setNotes] = useState("");
  const [selectedId, setSelectedId] = useState<string>("");
  const [postTitle, setPostTitle] = useState("");
  const [postViews, setPostViews] = useState("");
  const [report, setReport] = useState("");

  const selected = competitors.items.find((c) => c.id === selectedId) ?? competitors.items[0];
  const selectedPosts = selected ? posts.items.filter((p) => p.competitorId === selected.id) : [];

  const addCompetitor = () => {
    if (!username.trim()) return;
    const c = competitors.add({ username: username.trim(), displayName: username.trim(), profileUrl, platform, niche, notes });
    setSelectedId(c.id); setUsername(""); setProfileUrl(""); setNotes("");
  };
  const addPost = () => {
    if (!selected || !postTitle.trim()) return;
    posts.add({ competitorId: selected.id, postUrl: "", title: postTitle.trim(), views: postViews ? Number(postViews) : undefined });
    setPostTitle(""); setPostViews("");
  };
  const makeReport = () => {
    if (!selected) return;
    const r = competitorReport(selected, selectedPosts);
    setReport(r);
    logHistory("Competitor Analyzer", selected.username, r.split("\n")[2] ?? "");
  };

  return (
    <div>
      <PageHead title="Competitor Analyzer" sub="Manual competitor tracking: you enter what you observe, ViralForge turns it into patterns and a 7-day original strategy. No scraping, no invented metrics." />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-extrabold">Add competitor</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Username / page name"><input className="field" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="@creator" /></Field>
            <Field label="Profile URL"><input className="field" value={profileUrl} onChange={(e) => setProfileUrl(e.target.value)} placeholder="https://…" /></Field>
            <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
            <Field label="Niche"><Select ariaLabel="Niche" value={niche} onChange={setNiche} options={NICHES} /></Field>
          </div>
          <div className="mt-4"><Field label="Your notes"><textarea className="field" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Posting time, hook style, series format…" /></Field></div>
          <div className="mt-4"><GhostButton onClick={addCompetitor}><Plus size={15} /> Add competitor</GhostButton></div>
        </Card>

        <Card>
          <h3 className="mb-4 font-extrabold">Tracked competitors</h3>
          {competitors.items.length === 0 ? (
            <EmptyState title="No competitors yet" hint="Add one manually — a page you admire in your niche is a great start." />
          ) : (
            <ul className="space-y-2">
              {competitors.items.map((c) => (
                <li key={c.id} className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm ${selected?.id === c.id ? "border border-primary bg-card2" : "bg-card2"}`}>
                  <button className="text-left" onClick={() => setSelectedId(c.id)}>
                    <b>{c.username}</b> <span className="text-muted">· {c.platform} · {c.niche}</span>
                  </button>
                  <button aria-label={`Delete ${c.username}`} onClick={() => competitors.remove(c.id)} className="text-muted hover:text-pink"><Trash2 size={15} /></button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {selected && (
        <Card className="mt-5">
          <h3 className="font-extrabold">Posts you observed — {selected.username}</h3>
          <p className="mt-1 text-sm text-muted">Enter only numbers you actually saw on their public posts.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Field label="Post title"><input className="field" value={postTitle} onChange={(e) => setPostTitle(e.target.value)} /></Field>
            <Field label="Views (observed)"><input className="field" type="number" min="0" value={postViews} onChange={(e) => setPostViews(e.target.value)} /></Field>
            <div className="flex items-end"><GhostButton onClick={addPost}><Plus size={15} /> Add post</GhostButton></div>
          </div>
          {selectedPosts.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm">
              {selectedPosts.map((p) => (
                <li key={p.id} className="flex items-center justify-between rounded-xl bg-card2 px-3.5 py-2.5">
                  <span>{p.title}{typeof p.views === "number" && <span className="text-muted"> · {p.views.toLocaleString()} views</span>}</span>
                  <button aria-label="Delete post" onClick={() => posts.remove(p.id)} className="text-muted hover:text-pink"><Trash2 size={15} /></button>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5"><GenerateButton onClick={makeReport} label="Generate analysis + 7-day strategy" /></div>
          {report && (
            <div className="mt-5">
              <pre className="wrap rounded-2xl bg-sidebar p-4 text-sm leading-relaxed">{report}</pre>
              <div className="mt-4 flex flex-wrap gap-2">
                <CopyButton text={report} />
                <SaveButton type="competitor-report" title={`Competitor: ${selected.username}`} content={report} platform={selected.platform} />
                <ExportButton filename="competitor-report.txt" text={report} />
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
