"use client";
import { useMemo, useState } from "react";
import { Copy, Plus, Trash2 } from "lucide-react";
import { NICHES, PLATFORMS } from "@/lib/generator";
import { loadSampleData, saveContent, useProjects, useSaved } from "@/lib/store";
import { Card, CopyButton, EmptyState, ExportButton, Field, GhostButton, PageHead, Select } from "@/components/ui";

export default function Projects() {
  const projects = useProjects();
  const saved = useSaved();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [niche, setNiche] = useState("Horror");
  const [platform, setPlatform] = useState("Facebook");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const types = useMemo(() => ["All", ...new Set(saved.items.map((s) => s.contentType))], [saved.items]);
  const visible = saved.items.filter((s) =>
    (typeFilter === "All" || s.contentType === typeFilter) &&
    (s.title + s.content).toLowerCase().includes(search.toLowerCase()));

  const addProject = () => {
    if (!title.trim()) return;
    projects.add({ title: title.trim(), description, niche, platform, updatedAt: new Date().toISOString() });
    setTitle(""); setDescription("");
  };

  return (
    <div>
      <PageHead title="My Projects & Saved Content" sub="Everything you save from any tool lands here — search, filter, copy, duplicate, export or delete. Stored locally in demo mode." />
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <h3 className="mb-4 font-extrabold">New project</h3>
            <div className="space-y-4">
              <Field label="Title"><input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Darkloom Part 2 series" /></Field>
              <Field label="Description"><textarea className="field" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Niche"><Select ariaLabel="Niche" value={niche} onChange={setNiche} options={NICHES} /></Field>
                <Field label="Platform"><Select ariaLabel="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} /></Field>
              </div>
              <GhostButton onClick={addProject}><Plus size={15} /> Create project</GhostButton>
            </div>
          </Card>
          <Card>
            <h3 className="mb-3 font-extrabold">Projects ({projects.items.length})</h3>
            {projects.items.length === 0 ? (
              <EmptyState title="No projects yet" hint="Create one above, or load labeled sample data."
                action={<GhostButton onClick={loadSampleData}>Load sample data (demo)</GhostButton>} />
            ) : (
              <ul className="space-y-2.5">
                {projects.items.map((p) => (
                  <li key={p.id} className="rounded-xl bg-card2 px-3.5 py-3 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <p><b>{p.title}</b><br /><span className="text-muted">{p.niche} · {p.platform}{p.description ? ` · ${p.description}` : ""}</span></p>
                      <button aria-label="Delete project" onClick={() => projects.remove(p.id)} className="text-muted hover:text-pink"><Trash2 size={15} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <div className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap gap-3">
            <input className="field max-w-xs" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search saved content…" aria-label="Search saved" />
            <div className="w-48"><Select ariaLabel="Filter type" value={typeFilter} onChange={setTypeFilter} options={types} /></div>
            <ExportButton filename="saved-content.txt" text={visible.map((s) => `## ${s.title} (${s.contentType})\n${s.content}`).join("\n\n") || "Nothing saved"} />
          </div>
          {visible.length === 0 ? (
            <EmptyState title="Nothing saved yet" hint="Use the Save button in Prompt Studio, Caption Lab, Viral Finder and other tools." />
          ) : (
            <ul className="space-y-3">
              {visible.map((s) => (
                <li key={s.id} className="rounded-2xl border border-line bg-card p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-accent">{s.contentType}{s.platform ? ` · ${s.platform}` : ""} · {new Date(s.createdAt).toLocaleDateString()}</p>
                  <p className="mt-1 font-bold">{s.title}</p>
                  <p className="mt-1.5 line-clamp-3 whitespace-pre-line text-sm text-muted">{s.content}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <CopyButton text={s.content} />
                    <GhostButton onClick={() => saveContent(s.contentType, `${s.title} (copy)`, s.content, s.platform, s.tags)}><Copy size={14} /> Duplicate</GhostButton>
                    <button aria-label="Delete saved item" onClick={() => saved.remove(s.id)} className="rounded-xl border border-line bg-card2 p-2 text-muted hover:text-pink"><Trash2 size={15} /></button>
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
