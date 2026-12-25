"use client";
// Local persistence (Phase 1). Everything lives in the browser's
// localStorage, clearly labeled Demo Mode. Phase 2 swaps this layer for
// Supabase (see supabase/migrations/0001_init.sql) behind the same types.
import { useCallback, useEffect, useState } from "react";

export interface Project { id: string; title: string; description: string; niche: string; platform: string; createdAt: string; updatedAt: string }
export interface SavedContent { id: string; projectId?: string; contentType: string; title: string; content: string; platform: string; tags: string[]; createdAt: string }
export interface Competitor { id: string; platform: string; profileUrl: string; username: string; displayName: string; niche: string; notes: string; createdAt: string }
export interface CompetitorPost { id: string; competitorId: string; postUrl: string; title: string; views?: number; likes?: number; comments?: number; createdAt: string }
export type CalendarStatus = "Idea" | "Researching" | "Ready" | "Scheduled" | "Published";
export interface CalendarEntry { id: string; projectId?: string; title: string; content: string; platform: string; status: CalendarStatus; scheduledAt: string; createdAt: string }
export interface HistoryEntry { id: string; toolType: string; inputSummary: string; outputSummary: string; mode: string; createdAt: string }
export interface Settings { provider: "demo" | "gemini" | "openai"; model: string; language: string; creativity: number; defaultStyle: string }
export interface DemoUser { name: string; email: string; createdAt: string }

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
const now = () => new Date().toISOString();

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem("vf:" + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
function write<T>(key: string, value: T) {
  try { localStorage.setItem("vf:" + key, JSON.stringify(value)); } catch { /* storage full/blocked */ }
  window.dispatchEvent(new CustomEvent("vf:change", { detail: key }));
}

export function useCollection<T extends { id: string }>(key: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const sync = () => { setItems(read<T[]>(key, [])); setLoaded(true); };
    sync();
    const onChange = (e: Event) => { if ((e as CustomEvent).detail === key) sync(); };
    window.addEventListener("vf:change", onChange);
    return () => window.removeEventListener("vf:change", onChange);
  }, [key]);
  const add = useCallback((item: Omit<T, "id" | "createdAt"> & Partial<Pick<T, "id">>) => {
    const full = { ...item, id: item.id ?? uid(), createdAt: now() } as unknown as T;
    write(key, [full, ...read<T[]>(key, [])]);
    return full;
  }, [key]);
  const update = useCallback((id: string, patch: Partial<T>) => {
    write(key, read<T[]>(key, []).map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }, [key]);
  const remove = useCallback((id: string) => {
    write(key, read<T[]>(key, []).filter((i) => i.id !== id));
  }, [key]);
  const replaceAll = useCallback((next: T[]) => write(key, next), [key]);
  return { items, loaded, add, update, remove, replaceAll };
}

export const useProjects = () => useCollection<Project>("projects");
export const useSaved = () => useCollection<SavedContent>("saved");
export const useCompetitors = () => useCollection<Competitor>("competitors");
export const useCompetitorPosts = () => useCollection<CompetitorPost>("competitor_posts");
export const useCalendar = () => useCollection<CalendarEntry>("calendar");
export const useHistory = () => useCollection<HistoryEntry>("history");

export function logHistory(toolType: string, inputSummary: string, outputSummary: string, mode = "demo") {
  const entry: HistoryEntry = { id: uid(), toolType, inputSummary: inputSummary.slice(0, 200), outputSummary: outputSummary.slice(0, 300), mode, createdAt: now() };
  write("history", [entry, ...read<HistoryEntry[]>("history", [])].slice(0, 200));
}

export function saveContent(contentType: string, title: string, content: string, platform = "", tags: string[] = []) {
  const item: SavedContent = { id: uid(), contentType, title: title.slice(0, 140), content, platform, tags, createdAt: now() };
  write("saved", [item, ...read<SavedContent[]>("saved", [])]);
  return item;
}

export const DEFAULT_SETTINGS: Settings = { provider: "demo", model: "", language: "English", creativity: 0.7, defaultStyle: "Cinematic" };
export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  useEffect(() => { setSettings({ ...DEFAULT_SETTINGS, ...read<Partial<Settings>>("settings", {}) }); }, []);
  const save = (next: Settings) => { setSettings(next); write("settings", next); };
  return { settings, save };
}

export function useDemoUser() {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setUser(read<DemoUser | null>("user", null)); setLoaded(true); }, []);
  const login = (name: string, email: string) => {
    const u: DemoUser = { name: name || email.split("@")[0], email, createdAt: now() };
    write("user", u); setUser(u); return u;
  };
  const logout = () => { localStorage.removeItem("vf:user"); setUser(null); };
  return { user, loaded, login, logout };
}

export function loadSampleData() {
  const project: Project = { id: uid(), title: "Sample: Horror Reels Series (demo)", description: "Clearly-labeled sample data so you can explore. Delete anytime.", niche: "Horror", platform: "Facebook", createdAt: now(), updatedAt: now() };
  write("projects", [project, ...read<Project[]>("projects", [])]);
  saveContent("idea", "Sample idea: The Girl and the Shadow Wolf", "Hook: She heard her name whispered from the forest…\nStructure: hook → mystery → cliffhanger Part 1.", "Facebook", ["sample", "demo"]);
  const entry: CalendarEntry = { id: uid(), title: "Sample: Post Part 1 reel (demo)", content: "9–11 PM slot, AI-generated label ON.", platform: "Facebook", status: "Ready", scheduledAt: new Date(Date.now() + 86400000).toISOString().slice(0, 10), createdAt: now() };
  write("calendar", [entry, ...read<CalendarEntry[]>("calendar", [])]);
}
