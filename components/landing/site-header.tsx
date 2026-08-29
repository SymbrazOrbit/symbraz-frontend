// import Link from "next/link";
// import { buttonVariants } from "@/components/ui/button";

// const navItems = [
//   { label: "How it works", href: "#how-it-works" },
//   { label: "Roles", href: "#roles" },
//   { label: "Security", href: "#security" },
//   { label: "Pricing", href: "/pricing" },
// ];

// export function SiteHeader() {
//   return (
//     <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur">
//       <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
//         <Link href="/" className="flex items-center gap-2">
//           <svg width="26" height="26" viewBox="0 0 60 60" aria-hidden="true">
//             <circle cx="28" cy="28" r="14" fill="none" stroke="#0B117A" strokeWidth="6" />
//             <ellipse cx="28" cy="28" rx="21" ry="8" fill="none" stroke="#F76206" strokeWidth="1.2" strokeDasharray="2 2" transform="rotate(-20 28 28)" />
//             <circle cx="43" cy="21" r="2.4" fill="#F76206" />
//           </svg>
//           <span className="font-display text-sm tracking-wide text-primary">
//             SYMBRAZ<span className="ml-1 text-accent">ORBIT</span>
//           </span>
//         </Link>

//         <nav className="hidden items-center gap-8 md:flex">
//           {navItems.map((item) => (
//             <a
//               key={item.href}
//               href={item.href}
//               className="text-sm text-ink-secondary transition-colors hover:text-primary"
//             >
//               {item.label}
//             </a>
//           ))}
//         </nav>

//         <div className="flex items-center gap-3">
//           <Link
//             href="/login"
//             className="hidden text-sm font-medium text-primary sm:block"
//           >
//             Log in
//           </Link>
//           <Link
//             href="/signup"
//             className={buttonVariants({ variant: "accent", size: "sm" })}
//           >
//             Get started
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }


import Link from "next/link";

const navItems = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Roles", href: "#roles" },
  { label: "Security", href: "#security" },
  { label: "Pricing", href: "/pricing" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <svg
            width="26"
            height="26"
            viewBox="0 0 60 60"
            aria-hidden="true"
          >
            <circle
              cx="28"
              cy="28"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
            />
            <ellipse
              cx="28"
              cy="28"
              rx="21"
              ry="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="2 2"
              transform="rotate(-20 28 28)"
            />
            <circle cx="43" cy="21" r="2.4" fill="currentColor" />
          </svg>

          <span className="font-display text-sm font-semibold tracking-wide text-gray-900">
            Orbit
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-gray-600 transition-colors hover:text-gray-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-gray-900 transition-colors hover:text-gray-600 sm:block"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="inline-flex h-9 items-center justify-center rounded-md bg-gray-900 px-4 text-sm font-medium text-white transition-colors hover:bg-gray-800"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
