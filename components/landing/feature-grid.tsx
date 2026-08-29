// "use client";

// import { motion } from "framer-motion";
// import { ShieldCheck, Sparkles, Users } from "lucide-react";

// const features = [
//   {
//     icon: ShieldCheck,
//     title: "Verified & escrow-backed",
//     body: "Identity checks on tutors and employers, encrypted payments, and escrow that only releases when work is confirmed.",
//   },
//   {
//     icon: Sparkles,
//     title: "AI that stays in the background",
//     body: "Recommendations, meeting summaries, and proposal drafts - always labeled, always reviewed before anything sends.",
//   },
//   {
//     icon: Users,
//     title: "Communities, not just courses",
//     body: "Join subject communities, mentorship circles, and events tied to the people you're already learning or working with.",
//   },
// ];

// export function FeatureGrid() {
//   return (
//     <section id="security" className="bg-background py-16">
//       <div className="mx-auto max-w-6xl px-6">
//         <div className="grid gap-8 md:grid-cols-3">
//           {features.map((f, i) => (
//             <motion.div
//               key={f.title}
//               initial={{ opacity: 0, y: 16 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-80px" }}
//               transition={{ duration: 0.5, delay: i * 0.08 }}
//               className="rounded-lg border border-border bg-surface p-6 transition-shadow hover:shadow-hover"
//             >
//               <f.icon className="h-6 w-6 text-accent" />
//               <h3 className="mt-4 text-base font-semibold text-primary">
//                 {f.title}
//               </h3>
//               <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
//                 {f.body}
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
import { ShieldCheck, Sparkles, Users } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified & escrow-backed",
    body: "Identity checks on tutors and employers, encrypted payments, and escrow that only releases when work is confirmed.",
  },
  {
    icon: Sparkles,
    title: "AI that stays in the background",
    body: "Recommendations, meeting summaries, and proposal drafts - always labeled, always reviewed before anything sends.",
  },
  {
    icon: Users,
    title: "Communities, not just courses",
    body: "Join subject communities, mentorship circles, and events tied to the people you're already learning or working with.",
  },
];

export function FeatureGrid() {
  return (
    <section id="security" className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-lg border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <f.icon className="h-6 w-6 text-gray-900" />

              <h3 className="mt-4 text-base font-semibold text-gray-900">
                {f.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {f.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}