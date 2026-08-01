import Link from "next/link";
import { Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

const SATELLITES = [
  { label: "Learn", position: "top-[4%] left-[58%]", delay: "0s" },
  { label: "Teach & consult", position: "top-[54%] left-[86%]", delay: "2s" },
  { label: "Hire", position: "top-[78%] left-[16%]", delay: "4s" },
];

/**
 * HeroOrbit — signature element. The logo's own concept (a navy core, an
 * orange orbit path, a satellite) becomes the literal hero visual: one
 * account at the center, three role-capabilities orbiting it rather than
 * three separate products. This is the one deliberate visual risk on the
 * page; everything else stays quiet around it.
 */
export function HeroOrbit() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pb-16 pt-14 md:flex-row md:gap-8 md:px-6 md:pb-24 md:pt-20">
      <div className="flex-1 text-center md:text-left">
        <p className="text-sm font-medium uppercase tracking-widest text-accent-dark">
          One account, three orbits
        </p>
        <h1 className="mt-3 font-sans text-4xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl">
          Learn, teach, and hire —
          <br className="hidden md:block" /> without switching accounts.
        </h1>
        <p className="mx-auto mt-4 max-w-md font-sans text-base text-text-secondary md:mx-0">
          Symbraz Orbit puts tutoring, consulting, hiring, and a shared wallet
          under one profile. Pick the roles you need — your wallet, messages,
          and history follow you across all of them.
        </p>
        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
          <Link href="/signup">
            <Button variant="accent" size="lg">
              Create your account
            </Button>
          </Link>
          <a href="#how-it-works">
            <Button variant="secondary" size="lg">
              See how it works
            </Button>
          </a>
        </div>
      </div>

      <div
        className="relative aspect-square w-full max-w-[420px] flex-1"
        role="img"
        aria-label="Diagram: a central account orbited by Learn, Teach & consult, and Hire capabilities"
      >
        <div
          className="absolute inset-0 rounded-full border-2 border-dashed border-accent/40 motion-safe:animate-orbit-drift"
          style={{ transform: "rotate(-20deg)" }}
        />
        <div className="absolute inset-[15%] rounded-full border border-border" />

        <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-primary text-text-on-navy shadow-raised">
          <Wallet className="h-6 w-6" aria-hidden="true" />
          <span className="mt-1 text-[11px] font-medium">Your account</span>
        </div>

        {SATELLITES.map((sat) => (
          <div
            key={sat.label}
            className={`absolute ${sat.position} -translate-x-1/2 -translate-y-1/2 motion-safe:animate-satellite-bob`}
            style={{ animationDelay: sat.delay }}
          >
            <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface-card px-3 py-1.5 shadow-card">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="whitespace-nowrap text-xs font-medium text-text-primary">
                {sat.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
