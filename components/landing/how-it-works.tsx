// "use client";

// import { motion } from "framer-motion";

// const steps = [
//   {
//     n: "01",
//     title: "Select & schedule",
//     body: "Pick a service, choose a time - both your and the tutor's local time are shown before you confirm.",
//   },
//   {
//     n: "02",
//     title: "Pay into escrow",
//     body: "Your payment is held safely until the session actually happens, not released upfront.",
//   },
//   {
//     n: "03",
//     title: "Meet in your workspace",
//     body: "Video, chat, whiteboard, and file sharing - auto-created for every booking, no extra app.",
//   },
//   {
//     n: "04",
//     title: "Funds release",
//     body: "Once the session's marked complete, payment releases to the tutor automatically, minus commission.",
//   },
// ];

// export function HowItWorks() {
//   return (
//     <section id="how-it-works" className="bg-background py-16">
//       <div className="mx-auto max-w-6xl px-6">
//         <span className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
//           The booking flow
//         </span>
//         <h2 className="mt-3 max-w-lg font-display text-2xl text-primary sm:text-3xl">
//           Every booking follows the same four steps
//         </h2>

//         <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
//           {steps.map((step, i) => (
//             <motion.div
//               key={step.n}
//               initial={{ opacity: 0, y: 16 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-80px" }}
//               transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
//             >
//               <span className="font-display text-2xl text-accent">{step.n}</span>
//               <h3 className="mt-3 text-base font-semibold text-primary">
//                 {step.title}
//               </h3>
//               <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
//                 {step.body}
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Select & schedule",
    body: "Pick a service, choose a time - both your and the tutor's local time are shown before you confirm.",
  },
  {
    n: "02",
    title: "Pay into escrow",
    body: "Your payment is held safely until the session actually happens, not released upfront.",
  },
  {
    n: "03",
    title: "Meet in your workspace",
    body: "Video, chat, whiteboard, and file sharing - auto-created for every booking, no extra app.",
  },
  {
    n: "04",
    title: "Funds release",
    body: "Once the session's marked complete, payment releases to the tutor automatically, minus commission.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
          The booking flow
        </span>

        <h2 className="mt-3 max-w-lg font-display text-2xl text-gray-900 sm:text-3xl">
          Every booking follows the same four steps
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: "easeOut",
              }}
            >
              <span className="font-display text-2xl text-gray-900">
                {step.n}
              </span>

              <h3 className="mt-3 text-base font-semibold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}