"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCalendar, useDemoUser, useHistory, useProjects, useSaved } from "@/lib/store";
import { Card, GhostButton, PageHead } from "@/components/ui";

export default function Profile() {
  const { user, logout } = useDemoUser();
  const router = useRouter();
  const projects = useProjects(); const saved = useSaved();
  const calendar = useCalendar(); const history = useHistory();
  return (
    <div>
      <PageHead title="Profile" sub="Your demo profile and local usage. With Supabase Auth (Phase 2) this becomes your real account." />
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <div className="grad-bg flex h-16 w-16 items-center justify-center rounded-3xl text-2xl font-black text-white">
            {(user?.name ?? "G").slice(0, 1).toUpperCase()}
          </div>
          <h3 className="mt-4 text-xl font-extrabold">{user ? user.name : "Guest"}</h3>
          <p className="text-sm text-muted">{user ? user.email : "Not logged in"}</p>
          <p className="mt-2 text-sm text-muted">Plan: <b className="text-fg">Free (demo)</b>{user ? ` · Since ${new Date(user.createdAt).toLocaleDateString()}` : ""}</p>
          {user ? (
            <div className="mt-5"><GhostButton onClick={() => { logout(); router.push("/"); }}>Log out</GhostButton></div>
          ) : (
            <Link href="/login" className="grad-bg mt-5 inline-block rounded-xl px-5 py-2.5 font-bold text-white">Log in (demo)</Link>
          )}
        </Card>
        <Card>
          <h3 className="mb-4 font-extrabold">Local usage</h3>
          <ul className="space-y-3 text-sm">
            {[["Projects", projects.items.length], ["Saved items", saved.items.length], ["Calendar entries", calendar.items.length], ["Generations", history.items.length]].map(([label, v]) => (
              <li key={label as string} className="flex justify-between rounded-xl bg-card2 px-4 py-3"><span className="text-muted">{label}</span><b>{v}</b></li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">Counts come only from this browser's local storage — no server analytics in demo mode.</p>
        </Card>
      </div>
    </div>
  );
}
