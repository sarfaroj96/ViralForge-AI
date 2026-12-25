"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Flame, Info } from "lucide-react";
import { useDemoUser } from "@/lib/store";
import { Field } from "./ui";

export default function AuthForm({ mode }: { mode: "login" | "signup" | "forgot" }) {
  const router = useRouter();
  const { login } = useDemoUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const titles = { login: "Welcome back", signup: "Create your account", forgot: "Reset password" };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg("Please enter a valid email."); return; }
    if (mode === "forgot") {
      setMsg("Demo mode: no email was sent. With Supabase Auth configured (Phase 2), a real reset link is emailed here.");
      return;
    }
    if (password.length < 6) { setMsg("Password must be at least 6 characters (demo check only — it is never stored)."); return; }
    login(name, email);
    router.push("/dashboard");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center px-5 py-12">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-96 w-[640px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[110px]" />
      <div className="glass relative w-full max-w-md rounded-3xl p-8">
        <Link href="/" className="flex items-center justify-center gap-2 text-lg font-extrabold">
          <span className="grad-bg flex h-9 w-9 items-center justify-center rounded-xl"><Flame size={19} /></span>
          ViralForge <span className="grad-text">AI</span>
        </Link>
        <h1 className="mt-6 text-center text-2xl font-extrabold">{titles[mode]}</h1>
        <div className="mt-4 flex gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">
          <Info size={15} className="mt-0.5 shrink-0" />
          <span><b>Demo Mode:</b> this creates a local session in your browser only. No account is created on a server, no email verification happens, and your password is never stored. Supabase Auth (email + Google) plugs in via env vars in Phase 2.</span>
        </div>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <Field label="Display name"><input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="SK" autoComplete="name" /></Field>
          )}
          <Field label="Email"><input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></Field>
          {mode !== "forgot" && (
            <Field label="Password"><input className="field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete={mode === "signup" ? "new-password" : "current-password"} required /></Field>
          )}
          {msg && <p className="rounded-xl border border-line bg-card2 p-3 text-sm text-muted" role="status">{msg}</p>}
          <button className="grad-bg w-full rounded-xl py-3 font-bold text-white hover:opacity-90">
            {mode === "login" ? "Log in (demo)" : mode === "signup" ? "Create demo account" : "Send reset link"}
          </button>
        </form>
        <div className="mt-6 space-y-2 text-center text-sm text-muted">
          {mode !== "login" && <p>Already have an account? <Link className="font-bold text-accent" href="/login">Log in</Link></p>}
          {mode === "login" && <p>New here? <Link className="font-bold text-accent" href="/signup">Create account</Link> · <Link className="font-bold text-accent" href="/forgot-password">Forgot password?</Link></p>}
          {mode === "forgot" && <p><Link className="font-bold text-accent" href="/login">Back to login</Link></p>}
        </div>
      </div>
    </main>
  );
}
