"use client";
import Link from "next/link";
import { Info } from "lucide-react";
import { Card, PageHead } from "@/components/ui";

const PLANS = [
  ["Free", "₹0", "Current plan (demo)", ["All tools with demo generator", "Local projects & calendar", "Manual competitor tracking"]],
  ["Pro", "Coming soon", "Not purchasable yet", ["Live AI generation", "Advanced prompt studio", "Exports & higher limits"]],
  ["Team", "Coming soon", "Not purchasable yet", ["Shared workspace", "Multiple seats", "Collaboration"]],
] as const;

export default function Subscription() {
  return (
    <div>
      <PageHead title="Subscription" sub="You are on the Free demo plan. Paid billing is architecture-ready for Stripe / Indian gateways — there is no fake checkout." />
      <div className="mb-5 flex gap-2 rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 text-sm text-sky-200">
        <Info size={16} className="mt-0.5 shrink-0" />
        <span>Phase 1 has no payments. When billing launches it will use a real provider with proper Indian recurring-billing compliance.</span>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {PLANS.map(([name, price, status, items]) => (
          <Card key={name} className={name === "Free" ? "border-primary" : ""}>
            <h3 className="text-lg font-extrabold">{name}</h3>
            <p className="mt-1 text-2xl font-extrabold">{price}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wide text-accent">{status}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">{items.map((i) => <li key={i}>✓ {i}</li>)}</ul>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Questions? See the <Link href="/dashboard/help" className="font-bold text-accent">Help Center</Link>.</p>
    </div>
  );
}
