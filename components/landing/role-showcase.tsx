// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { GraduationCap, Presentation, Briefcase } from "lucide-react";

// const roles = [
//   {
//     key: "learner",
//     label: "Learner",
//     icon: GraduationCap,
//     headline:
//       "Find the right tutor, book, and learn - without leaving one dashboard.",
//     points: [
//       "Search and book verified tutors by skill, price, or availability",
//       "Pay straight from your wallet - funds sit in escrow until the session happens",
//       "Join communities, track certificates, and keep every past session on file",
//     ],
//   },
//   {
//     key: "tutor",
//     label: "Tutor",
//     icon: Presentation,
//     headline:
//       "Teach, consult, and get paid - with your schedule in your control.",
//     points: [
//       "List 1:1 sessions, group classes, or consulting packages with your own pricing",
//       "Manage bookings, students, and employer requests from one inbox",
//       "Track earnings and withdraw straight from your revenue dashboard",
//     ],
//   },
//   {
//     key: "employer",
//     label: "Employer",
//     icon: Briefcase,
//     headline:
//       "Post work, review experts, and hire - with escrow-backed contracts.",
//     points: [
//       "Search experts by skill, industry, rate, and verified status",
//       "Move candidates through a clear pipeline, from application to contract",
//       "Fund milestones in escrow and release payment as work is approved",
//     ],
//   },
// ] as const;

// type RoleKey = (typeof roles)[number]["key"];

// export function RoleShowcase() {
//   const [active, setActive] = useState<RoleKey>("learner");
//   const current = roles.find((r) => r.key === active)!;

//   return (
//     <section id="roles" className="bg-surface py-16">
//       <div className="mx-auto max-w-6xl px-6">
//         <div className="max-w-xl">
//           <span className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
//             Built for how you actually work
//           </span>
//           <h2 className="mt-3 font-display text-2xl text-primary sm:text-3xl">
//             One account. Three ways to use it.
//           </h2>
//         </div>

//         <div
//           role="tablist"
//           aria-label="Product roles"
//           className="mt-10 flex gap-2 border-b border-border"
//         >
//           {roles.map((role) => {
//             const isActive = active === role.key;
//             return (
//               <button
//                 key={role.key}
//                 role="tab"
//                 aria-selected={isActive}
//                 onClick={() => setActive(role.key)}
//                 className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
//                   isActive ? "text-primary" : "text-ink-secondary"
//                 }`}
//               >
//                 <role.icon className="h-4 w-4" />
//                 {role.label}
//                 {isActive && (
//                   <motion.span
//                     layoutId="role-tab-underline"
//                     className="absolute -bottom-px left-0 right-0 h-0.5 bg-accent"
//                     transition={{ type: "spring", stiffness: 400, damping: 32 }}
//                   />
//                 )}
//               </button>
//             );
//           })}
//         </div>

//         <AnimatePresence mode="wait">
//           <motion.div
//             key={current.key}
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -8 }}
//             transition={{ duration: 0.25, ease: "easeOut" }}
//             className="grid gap-8 py-10 md:grid-cols-2"
//           >
//             <h3 className="font-display text-xl leading-snug text-primary sm:text-2xl">
//               {current.headline}
//             </h3>
//             <ul className="space-y-4">
//               {current.points.map((point) => (
//                 <li key={point} className="flex gap-3 text-sm text-ink-secondary">
//                   <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
//                   {point}
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         </AnimatePresence>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Presentation, Briefcase } from "lucide-react";

const roles = [
  {
    key: "learner",
    label: "Learner",
    icon: GraduationCap,
    headline:
      "Find the right tutor, book, and learn - without leaving one dashboard.",
    points: [
      "Search and book verified tutors by skill, price, or availability",
      "Pay straight from your wallet - funds sit in escrow until the session happens",
      "Join communities, track certificates, and keep every past session on file",
    ],
  },
  {
    key: "tutor",
    label: "Tutor",
    icon: Presentation,
    headline:
      "Teach, consult, and get paid - with your schedule in your control.",
    points: [
      "List 1:1 sessions, group classes, or consulting packages with your own pricing",
      "Manage bookings, students, and employer requests from one inbox",
      "Track earnings and withdraw straight from your revenue dashboard",
    ],
  },
  {
    key: "employer",
    label: "Employer",
    icon: Briefcase,
    headline:
      "Post work, review experts, and hire - with escrow-backed contracts.",
    points: [
      "Search experts by skill, industry, rate, and verified status",
      "Move candidates through a clear pipeline, from application to contract",
      "Fund milestones in escrow and release payment as work is approved",
    ],
  },
] as const;

type RoleKey = (typeof roles)[number]["key"];

export function RoleShowcase() {
  const [active, setActive] = useState<RoleKey>("learner");
  const current = roles.find((r) => r.key === active)!;

  return (
    <section id="roles" className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
            Built for how you actually work
          </span>

          <h2 className="mt-3 font-display text-2xl text-gray-900 sm:text-3xl">
            One account. Three ways to use it.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Product roles"
          className="mt-10 flex gap-2 border-b border-gray-200"
        >
          {roles.map((role) => {
            const isActive = active === role.key;

            return (
              <button
                key={role.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(role.key)}
                className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <role.icon className="h-4 w-4" />

                {role.label}

                {isActive && (
                  <motion.span
                    layoutId="role-tab-underline"
                    className="absolute -bottom-px left-0 right-0 h-0.5 bg-gray-900"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid gap-8 py-10 md:grid-cols-2"
          >
            <h3 className="font-display text-xl leading-snug text-gray-900 sm:text-2xl">
              {current.headline}
            </h3>

            <ul className="space-y-4">
              {current.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm text-gray-600"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
