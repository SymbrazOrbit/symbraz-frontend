"use client";

import { motion } from "framer-motion";
import { Award, FileText, ExternalLink, CheckCircle2 } from "lucide-react";
import type { TutorPortfolioItem } from "@/types/tutor";

interface TutorPortfolioProps {
  items: TutorPortfolioItem[] | undefined;
  delay?: number;
}

export function TutorPortfolio({ items = [], delay = 0.25 }: TutorPortfolioProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6 rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Award className="h-6 w-6 text-primary" />
        <h2 className="text-xl font-semibold text-text-primary">Portfolio</h2>
      </div>

      {!items || items.length === 0 ? (
        <div className="text-center py-8">
          <FileText className="mx-auto h-8 w-8 text-text-secondary mb-2" />
          <p className="text-text-secondary">No portfolio items yet</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: delay + index * 0.05 }}
              className="group relative rounded-lg border border-border bg-surface-bg overflow-hidden hover:border-primary/30 transition-all p-4"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-medium text-text-primary line-clamp-2">{item.title}</p>
                    {item.verified && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-label="Verified" />
                    )}
                  </div>
                  <p className="text-xs text-text-secondary mt-1 capitalize">{item.type}</p>
                </div>
              </div>

              {item.description && (
                <p className="line-clamp-2 text-xs text-text-secondary mb-3">{item.description}</p>
              )}

              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  View <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}