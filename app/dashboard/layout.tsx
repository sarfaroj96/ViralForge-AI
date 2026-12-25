"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays, Captions, Clapperboard, CreditCard, Flame, FolderOpen, Hash,
  HelpCircle, History, Image as ImageIcon, LayoutDashboard, LogOut, Menu,
  Plug, ScrollText, Search, Settings, Swords, TrendingUp, User, Video, X,
} from "lucide-react";
import { useDemoUser } from "@/lib/store";
import { ModeBadge } from "@/components/ui";

const NAV: [string, [string, string, React.ElementType][]][] = [
  ["", [["Dashboard", "/dashboard", LayoutDashboard]]],
  ["Discover", [
    ["Viral Finder", "/dashboard/viral-finder", Search],
    ["Trend Explorer", "/dashboard/trend-explorer", TrendingUp],
    ["Competitor Analyzer", "/dashboard/competitor-analyzer", Swords],
    ["Video Analyzer", "/dashboard/video-analyzer", Video],
  ]],
  ["Create", [
    ["AI Prompt Studio", "/dashboard/prompt-studio", Clapperboard],
    ["Caption & Hook Lab", "/dashboard/caption-lab", Captions],
    ["Hashtag Generator", "/dashboard/hashtag-generator", Hash],
    ["Script Generator", "/dashboard/script-generator", ScrollText],
    ["Thumbnail Studio", "/dashboard/thumbnail-studio", ImageIcon],
  ]],
  ["Manage", [
    ["Content Calendar", "/dashboard/content-calendar", CalendarDays],
    ["My Projects & Saved", "/dashboard/projects", FolderOpen],
    ["Content History", "/dashboard/history", History],
  ]],
  ["Account", [
    ["AI Settings", "/dashboard/settings", Settings],
    ["API Integrations", "/dashboard/integrations", Plug],
    ["Profile", "/dashboard/profile", User],
    ["Subscription", "/dashboard/subscription", CreditCard],
    ["Help Center", "/dashboard/help", HelpCircle],
  ]],
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useDemoUser();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-2 px-5 py-5 text-lg font-extrabold">
        <span className="grad-bg flex h-9 w-9 items-center justify-center rounded-xl"><Flame size={19} /></span>
        ViralForge <span className="grad-text">AI</span>
      </Link>
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4" aria-label="Dashboard">
        {NAV.map(([section, items]) => (
          <div key={section || "main"}>
            {section && <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-widest text-muted">{section}</p>}
            <ul className="space-y-0.5">
              {items.map(([label, href, Icon]) => {
                const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link href={href} onClick={() => setOpen(false)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${active ? "grad-bg text-white" : "text-muted hover:bg-card2 hover:text-fg"}`}>
                      <Icon size={16} /> {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-line p-4">
        <ModeBadge />
        <p className="mt-2 truncate text-sm font-bold">{user ? user.name : "Guest (demo)"}</p>
        <p className="truncate text-xs text-muted">{user ? user.email : "Not logged in — data stays in this browser"}</p>
        {user ? (
          <button onClick={() => { logout(); router.push("/"); }} className="mt-3 flex items-center gap-2 text-sm font-semibold text-muted hover:text-fg">
            <LogOut size={15} /> Log out
          </button>
        ) : (
          <Link href="/login" className="mt-3 inline-block text-sm font-bold text-accent">Log in (demo)</Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:flex">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-sidebar lg:block">{sidebar}</aside>
      <div className="min-w-0 flex-1">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-sidebar/90 px-4 py-3 backdrop-blur lg:hidden">
          <span className="flex items-center gap-2 font-extrabold">
            <span className="grad-bg flex h-8 w-8 items-center justify-center rounded-lg"><Flame size={16} /></span> ViralForge AI
          </span>
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="rounded-lg border border-line p-2">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
        {open && <div className="fixed inset-y-0 left-0 z-30 w-72 border-r border-line bg-sidebar lg:hidden">{sidebar}</div>}
        <main className="mx-auto max-w-6xl px-4 py-7 md:px-8">{children}</main>
      </div>
    </div>
  );
}
