"use client";

import { motion } from "framer-motion";
import { Zap, Briefcase } from "lucide-react";
import type { TutorPublicProfile } from "@/types/tutor";

interface TutorExpertiseProps {
  tutor: TutorPublicProfile;
  delay?: number;
}

export function TutorExpertise({ tutor, delay = 0.15 }: TutorExpertiseProps) {
  if (tutor.expertiseAreas.length === 0 && tutor.industriesServed.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6 rounded-lg border border-border bg-surface-card p-6"
    >
      <div>
        <h2 className="mb-4 text-xl font-semibold text-text-primary">Expertise</h2>

        {tutor.expertiseAreas.length > 0 && (
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-text-primary">Subjects & Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {tutor.expertiseAreas.map((subject) => (
                <span
                  key={subject}
                  className="rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        )}

        {tutor.industriesServed.length > 0 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-text-primary">Industries Served</h3>
            </div>
            <div className="space-y-2">
              {tutor.industriesServed.map((industry) => (
                <div key={industry} className="flex items-center gap-2 text-text-secondary">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  {industry}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}