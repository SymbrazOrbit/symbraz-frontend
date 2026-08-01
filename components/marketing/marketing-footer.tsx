import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-surface-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center md:flex-row md:justify-between md:text-left md:px-6">
        <div className="flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 60 60" aria-hidden="true">
            <circle cx="28" cy="28" r="14" fill="none" stroke="#0B117A" strokeWidth="6" />
            <ellipse cx="28" cy="28" rx="21" ry="8" fill="none" stroke="#F76206" strokeWidth="1.2" strokeDasharray="2 2" transform="rotate(-20 28 28)" />
            <circle cx="43" cy="21" r="2.4" fill="#F76206" />
          </svg>
          <span className="font-display text-xs text-primary">ORBIT</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-text-secondary">
          <Link href="/terms" className="hover:text-text-primary">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-text-primary">
            Privacy
          </Link>
          <a href="#for-tutors" className="hover:text-text-primary">
            For tutors
          </a>
          <a href="#for-employers" className="hover:text-text-primary">
            For employers
          </a>
        </nav>

        <p className="text-xs text-text-secondary">
          &copy; {new Date().getFullYear()} Symbraz Orbit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
