// "use client";

// import { motion } from "framer-motion";
// import Link from "next/link";
// import { Users, Star } from "lucide-react";
// import { TutorCard } from "@/components/marketplace/tutor-card";
// import type { TutorProfile } from "@/types/tutor";

// interface SimilarTutorsProps {
//   tutors: TutorProfile[];
//   delay?: number;
// }

// export function SimilarTutors({ tutors, delay = 0.4 }: SimilarTutorsProps) {
//   if (!tutors || tutors.length === 0) {
//     return null;
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 8 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4, delay }}
//       className="space-y-6"
//     >
//       <div>
//         <h2 className="text-xl font-semibold text-text-primary">
//           Similar tutors
//         </h2>
//         <p className="mt-1 text-text-secondary">
//           Other qualified tutors in the same subjects
//         </p>
//       </div>

//       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//         {tutors.slice(0, 3).map((tutor, index) => (
//           <TutorCard key={tutor.id} tutor={tutor} delay={index * 0.05} />
//         ))}
//       </div>

//       <div className="text-center">
//         <Link
//           href="/learner/search"
//           className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
//         >
//           View all tutors
//           <span>→</span>
//         </Link>
//       </div>
//     </motion.div>
//   );
// }
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { TutorCard } from "@/components/marketplace/tutor-card";
import type { TutorProfile } from "@/types/tutor";

interface SimilarTutorsProps {
  tutors: TutorProfile[];
  delay?: number;
}

export function SimilarTutors({ tutors, delay = 0.4 }: SimilarTutorsProps) {
  const params = useParams();
  const role = (params.role as string) || "learner";

  if (!tutors || tutors.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold text-text-primary">
          Similar tutors
        </h2>
        <p className="mt-1 text-text-secondary">
          Other qualified tutors in the same subjects
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tutors.slice(0, 3).map((tutor, index) => (
          <TutorCard key={tutor.id} tutor={tutor} role={role} delay={index * 0.05} />
        ))}
      </div>

      <div className="text-center">
        <Link
          href={`/${role}/search`}
          className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
        >
          View all tutors
          <span>→</span>
        </Link>
      </div>
    </motion.div>
  );
}

