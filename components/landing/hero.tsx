// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { buttonVariants } from "@/components/ui/button";
// import { OrbitVisual } from "./orbit-visual";

// export function Hero() {
//   return (
//     <section className="relative overflow-hidden bg-background">
//       <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:grid-cols-2 md:py-28">
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, ease: "easeOut" }}
//         >
//           <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wide text-ink-secondary">
//             One account, every role
//           </span>

//           <h1 className="mt-6 font-display text-4xl leading-tight text-primary sm:text-5xl">
//             Learn. Teach. Hire.
//             <br />
//             <span className="text-accent">One orbit.</span>
//           </h1>

//           <p className="mt-6 max-w-md text-base leading-relaxed text-ink-secondary">
//             Symbraz Orbit is one account that moves between roles - book a
//             tutor, take on consulting work, or hire an expert - without
//             switching logins, wallets, or dashboards.
//           </p>

//           <div className="mt-8 flex flex-wrap items-center gap-4">
//             <Link
//               href="/signup"
//               className={buttonVariants({ variant: "accent", size: "lg" })}
//             >
//               Get started free
//             </Link>
//             <a
//               href="#how-it-works"
//               className={buttonVariants({ variant: "outline", size: "lg" })}
//             >
//               See how it works
//             </a>
//           </div>

//           <p className="mt-6 text-xs text-ink-secondary">
//             Start as a Learner, Tutor, or Employer - add another role later
//             from your account whenever you&apos;re ready.
//           </p>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.92 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
//           className="relative hidden md:block"
//         >
//           <OrbitVisual />
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { OrbitVisual } from "./orbit-visual";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-600">
            One account, every role
          </span>

          <h1 className="mt-6 font-display text-4xl leading-tight text-gray-900 sm:text-5xl">
            Learn. Teach. Hire.
            <br />
            <span className="text-gray-900">One orbit.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-gray-600">
            Orbit is one account that moves between roles - book a tutor,
            take on consulting work, or hire an expert - without switching
            logins, wallets, or dashboards.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gray-900 px-6 text-sm font-medium text-white transition-colors hover:bg-gray-800"
            >
              Get started free
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex h-11 items-center justify-center rounded-md border border-gray-300 bg-white px-6 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50"
            >
              See how it works
            </a>
          </div>

          <p className="mt-6 text-xs text-gray-500">
            Start as a Learner, Tutor, or Employer - add another role later
            from your account whenever you&apos;re ready.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative hidden md:block"
        >
          <OrbitVisual />
        </motion.div>
      </div>
    </section>
  );
}
