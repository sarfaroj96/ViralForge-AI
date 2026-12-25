import Link from "next/link";
import {
  CalendarDays, Captions, Clapperboard, Flame, Hash, Image as ImageIcon,
  LineChart, Play, ScrollText, Search, Sparkles, Swords, TrendingUp, Zap,
} from "lucide-react";
import LandingPreview from "@/components/LandingPreview";

const FEATURES = [
  { icon: Search, title: "Viral Finder", desc: "Niche-wise content idea discovery with hooks and structures — clearly labeled, never fake view counts.", href: "/dashboard/viral-finder" },
  { icon: Clapperboard, title: "AI Prompt Studio", desc: "Scene-by-scene video prompts for Veo, Sora, Kling and Runway with timing, camera and sound design.", href: "/dashboard/prompt-studio" },
  { icon: Captions, title: "Caption & Hook Lab", desc: "10 captions, 10 hooks, 5 CTAs per topic — including Hindi/Hinglish for Indian audiences.", href: "/dashboard/caption-lab" },
  { icon: Hash, title: "Hashtag Research", desc: "Broad, niche, long-tail and community hashtag groups. No invented search volumes.", href: "/dashboard/hashtag-generator" },
  { icon: Swords, title: "Competitor Analyzer", desc: "Track competitors manually, spot patterns, and get a 7-day original strategy.", href: "/dashboard/competitor-analyzer" },
  { icon: TrendingUp, title: "Trend Explorer", desc: "Keyword expansion and angle brainstorming, with real-data integrations on the roadmap.", href: "/dashboard/trend-explorer" },
  { icon: ScrollText, title: "Script Generator", desc: "Timestamped scripts with voiceover and visual directions for Shorts, Reels and long-form.", href: "/dashboard/script-generator" },
  { icon: ImageIcon, title: "Thumbnail Studio", desc: "Thumbnail concepts, main text, colour palettes and AI image prompts.", href: "/dashboard/thumbnail-studio" },
  { icon: CalendarDays, title: "Content Calendar", desc: "Plan 7/15/30 days of content, track status from Idea to Published.", href: "/dashboard/content-calendar" },
];

const PLATFORMS = ["Instagram", "Facebook", "YouTube", "TikTok", "Pinterest", "X", "LinkedIn", "Threads"];
const STEPS = [
  ["1. Discover", "Pick a niche and keyword. Get structured viral-style ideas with hooks."],
  ["2. Create", "Turn an idea into a video prompt, script, caption and hashtags in minutes."],
  ["3. Plan", "Save to projects, drop it on the calendar, post consistently."],
  ["4. Grow", "Analyze what worked, study competitors, repeat the winning format."],
];
const FAQS = [
  ["Is the trend data real?", "Phase 1 is honest: idea discovery uses a built-in local generator (labeled DEMO) or your own Gemini/OpenAI key (labeled AI-GENERATED). Real platform data arrives with official API integrations in Phase 2 — we never fake view counts."],
  ["Do I need an API key?", "No. Every tool works offline in demo mode. Add a Gemini or OpenAI key server-side later for live AI generation."],
  ["Which video generators are supported?", "Prompt presets for Google Veo, OpenAI Sora, Kling, Runway and a generic format."],
  ["Is my data private?", "In demo mode everything stays in your browser. The Supabase schema ships with Row Level Security so each user only sees their own data."],
  ["Does it auto-post to my pages?", "No. Planning and creation only — publishing needs official platform APIs and your explicit permission (Phase 2)."],
];

export default function Landing() {
  return (
    <main className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold">
          <span className="grad-bg flex h-9 w-9 items-center justify-center rounded-xl"><Flame size={19} /></span>
          ViralForge <span className="grad-text">AI</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-muted md:flex">
          <a href="#features" className="hover:text-fg">Features</a>
          <a href="#how" className="hover:text-fg">How it works</a>
          <a href="#pricing" className="hover:text-fg">Pricing</a>
          <a href="#faq" className="hover:text-fg">FAQ</a>
        </nav>
        <div className="flex gap-2">
          <Link href="/login" className="rounded-xl border border-line px-4 py-2 text-sm font-bold hover:border-primary">Log in</Link>
          <Link href="/signup" className="grad-bg rounded-xl px-4 py-2 text-sm font-bold text-white">Start free</Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-bold text-violet-300">
            <Sparkles size={13} /> Discover Trends. Create Viral Content. Grow Faster.
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Stop Guessing. Start Creating <span className="grad-text">Content That Performs.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Discover viral content ideas, analyze competitors, generate AI video prompts, and create
            platform-ready captions and hashtags with ViralForge AI.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="grad-bg inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-bold text-white shadow-xl shadow-violet-900/40 hover:opacity-90">
              <Zap size={18} /> Start Creating Free
            </Link>
            <a href="#features" className="inline-flex items-center gap-2 rounded-2xl border border-line bg-card px-6 py-3.5 font-bold hover:border-primary">
              <Play size={18} /> Explore Features
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">No API key needed · Works in honest demo mode · Hindi/Hinglish supported</p>
        </div>
        <LandingPreview />
      </section>

      <section className="relative z-10 border-y border-line bg-sidebar/60 py-8">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-muted">Built for creators on</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            {PLATFORMS.map((p) => <span key={p} className="rounded-full border border-line bg-card px-4 py-1.5 text-sm font-semibold">{p}</span>)}
          </div>
        </div>
      </section>

      <section id="features" className="relative z-10 mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-center text-3xl font-extrabold md:text-4xl">One dashboard. <span className="grad-text">Every creator tool.</span></h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">Research, prompts, captions, hashtags, competitors and planning — without fake analytics or empty buttons.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Link key={f.title} href={f.href} className="card-hover rounded-3xl border border-line bg-card p-6">
              <span className="grad-bg flex h-11 w-11 items-center justify-center rounded-2xl"><f.icon size={20} /></span>
              <h3 className="mt-4 font-bold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="how" className="relative z-10 border-y border-line bg-sidebar/60 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">How it works</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {STEPS.map(([t, d]) => (
              <div key={t} className="rounded-3xl border border-line bg-card p-6">
                <h3 className="grad-text text-lg font-extrabold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
          <div className="glass mx-auto mt-12 flex max-w-3xl items-start gap-4 rounded-3xl p-6">
            <LineChart className="mt-1 shrink-0 text-accent" />
            <div>
              <h3 className="font-bold">Why creators use ViralForge AI</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Because blank-page time kills consistency. ViralForge turns one idea into a full content
                package — prompt, script, caption, hashtags, thumbnail concept and a calendar slot — while
                staying honest about what is demo, AI-generated, or real data.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="relative z-10 mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-center text-3xl font-extrabold md:text-4xl">Pricing</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted">Phase 1 is free in demo mode. Paid plans are architecture-ready — no fake checkout.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            ["Free", "₹0", ["All creator tools (demo generator)", "Limited saved projects", "Manual competitor tracking", "Content calendar"], false],
            ["Pro", "Coming soon", ["Live AI generation (your key or ours)", "Advanced prompt studio", "Extended competitor tracking", "Export everywhere"], true],
            ["Team", "Coming soon", ["Shared projects & workspace", "Multiple seats", "Collaboration & roles", "Priority support"], false],
          ].map(([name, price, items, hot]) => (
            <div key={name as string} className={`rounded-3xl border p-7 ${hot ? "border-primary bg-card shadow-2xl shadow-violet-950/50" : "border-line bg-card"}`}>
              {hot ? <span className="grad-bg mb-3 inline-block rounded-full px-3 py-0.5 text-xs font-bold text-white">MOST POPULAR</span> : null}
              <h3 className="text-xl font-extrabold">{name}</h3>
              <p className="mt-2 text-3xl font-extrabold">{price}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-muted">
                {(items as string[]).map((i) => <li key={i}>✓ {i}</li>)}
              </ul>
              <Link href="/signup" className={`mt-7 block rounded-xl px-5 py-3 text-center font-bold ${hot ? "grad-bg text-white" : "border border-line hover:border-primary"}`}>
                Start free
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="relative z-10 mx-auto max-w-3xl px-5 pb-20">
        <h2 className="text-center text-3xl font-extrabold">FAQ</h2>
        <div className="mt-10 space-y-3">
          {FAQS.map(([q, a]) => (
            <details key={q} className="rounded-2xl border border-line bg-card p-5">
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-24">
        <div className="grad-bg rounded-[2rem] p-10 text-center shadow-2xl shadow-violet-950/60">
          <h2 className="text-3xl font-extrabold text-white">Your next viral post starts with one idea.</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85">Open the dashboard, pick your niche, and generate your first content package in minutes.</p>
          <Link href="/signup" className="mt-7 inline-block rounded-2xl bg-white px-7 py-3.5 font-extrabold text-violet-700 hover:opacity-90">Start Creating Free</Link>
        </div>
      </section>

      <footer className="relative z-10 border-t border-line bg-sidebar py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-muted">
          <p className="flex items-center gap-2 font-bold text-fg"><span className="grad-bg flex h-7 w-7 items-center justify-center rounded-lg"><Flame size={15} /></span> ViralForge AI</p>
          <p>Discover Trends. Create Viral Content. Grow Faster.</p>
          <div className="flex gap-5">
            <Link href="/dashboard/help" className="hover:text-fg">Help</Link>
            <Link href="/login" className="hover:text-fg">Log in</Link>
            <Link href="/signup" className="hover:text-fg">Sign up</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
