import Link from "next/link";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#for-tutors", label: "For tutors" },
  { href: "#for-employers", label: "For employers" },
];

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface-card/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Symbraz Orbit home">
          <svg width="26" height="26" viewBox="0 0 60 60" aria-hidden="true">
            <circle cx="28" cy="28" r="14" fill="none" stroke="#0B117A" strokeWidth="6" />
            <ellipse cx="28" cy="28" rx="21" ry="8" fill="none" stroke="#F76206" strokeWidth="1.2" strokeDasharray="2 2" transform="rotate(-20 28 28)" />
            <circle cx="43" cy="21" r="2.4" fill="#F76206" />
          </svg>
          <span className="font-display text-sm text-primary">ORBIT</span>
        </Link>

        <nav className="hidden flex-1 items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="cursor-pointer">
              Log in
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="accent" size="sm" className="cursor-pointer">
              Create account
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
