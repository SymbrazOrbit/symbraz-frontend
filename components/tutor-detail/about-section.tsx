"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, GraduationCap } from "lucide-react";
import type { TutorPublicProfile } from "@/types/tutor";

interface TutorAboutProps {
  tutor: TutorPublicProfile;
  delay?: number;
}

export function TutorAbout({ tutor, delay = 0.1 }: TutorAboutProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6 rounded-lg border border-border bg-surface-card p-6"
    >
      <div>
        <h2 className="mb-4 text-xl font-semibold text-text-primary">About</h2>
        <p className="whitespace-pre-line text-text-secondary leading-relaxed">
          {tutor.user.bio || "This tutor hasn't added a bio yet."}
        </p>
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-text-primary">Experience</h3>
        </div>
        <p className="text-text-secondary">
          {tutor.yearsExperience} years of teaching experience
        </p>
      </div>

      {tutor.education.length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-text-primary">Education</h3>
          </div>
          <div className="space-y-2">
            {tutor.education.map((entry) => (
              <div key={entry.id} className="text-text-secondary">
                <span className="font-medium text-text-primary">{entry.degree}</span>
                {" - "}
                {entry.institution}
              </div>
            ))}
          </div>
        </div>
      )}

      {tutor.certifications.length > 0 && (
        <div>
          <h3 className="mb-2 font-semibold text-text-primary">Certifications</h3>
          <div className="space-y-2">
            {tutor.certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-2 rounded-md bg-success/10 px-3 py-2"
              >
                <Award className="h-4 w-4 text-success" />
                <span className="text-sm text-text-primary">
                  {cert.name} &middot; {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}