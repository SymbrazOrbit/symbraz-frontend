"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Globe } from "lucide-react";
import type { TutorDetailProfile } from "@/types/tutor";

interface TutorAboutProps {
  tutor: TutorDetailProfile;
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
          {tutor.fullBio}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Experience */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-text-primary">Experience</h3>
          </div>
          <p className="text-text-secondary">
            {tutor.experienceYears} years of teaching experience
          </p>
        </div>

        {/* Success Rate */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-text-primary">Success Rate</h3>
          </div>
          <p className="text-text-secondary">{tutor.successRate}% student success rate</p>
        </div>

        {/* Teaching Style */}
        <div className="sm:col-span-2">
          <h3 className="mb-2 font-semibold text-text-primary">Teaching Style</h3>
          <p className="text-text-secondary">{tutor.teachingStyle}</p>
        </div>
      </div>

      {/* Education */}
      {tutor.education && (
        <div>
          <h3 className="mb-2 font-semibold text-text-primary">Education</h3>
          <p className="text-text-secondary">{tutor.education}</p>
        </div>
      )}

      {/* Languages */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-text-primary">Languages</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {tutor.languages.map((language) => (
            <span
              key={language}
              className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
            >
              {language}
            </span>
          ))}
        </div>
      </div>

      {/* Certifications */}
      {tutor.certifications.length > 0 && (
        <div>
          <h3 className="mb-2 font-semibold text-text-primary">Certifications</h3>
          <div className="space-y-2">
            {tutor.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-2 rounded-md bg-success/10 px-3 py-2"
              >
                <Award className="h-4 w-4 text-success" />
                <span className="text-sm text-text-primary">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
