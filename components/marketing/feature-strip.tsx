import { Wallet, ShieldCheck, Users2, Video } from "lucide-react";

const FEATURES = [
  {
    icon: Wallet,
    title: "One wallet",
    body: "Fiat and crypto balances, plus escrow that holds payment until work is confirmed.",
  },
  {
    icon: ShieldCheck,
    title: "Verified profiles",
    body: "Identity and credential badges so you know who you're booking or hiring.",
  },
  {
    icon: Users2,
    title: "Communities",
    body: "Join groups around a subject or industry — not just a marketplace listing.",
  },
  {
    icon: Video,
    title: "Built-in video",
    body: "Run sessions and interviews without leaving the platform.",
  },
];

export function FeatureStrip() {
  return (
    <section className="border-y border-border bg-surface-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-2 md:grid-cols-4 md:px-6">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/10">
              <f.icon className="h-5 w-5 text-accent-dark" aria-hidden="true" />
            </div>
            <h3 className="mt-3 font-sans text-sm font-semibold text-text-primary">{f.title}</h3>
            <p className="mt-1 font-sans text-sm text-text-secondary">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
