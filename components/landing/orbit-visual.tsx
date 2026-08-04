"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Wallet } from "lucide-react";

const roles = [
  { label: "Learner", angle: -90 },
  { label: "Tutor", angle: 30 },
  { label: "Employer", angle: 150 },
] as const;

/**
 * The product's core mechanic — one identity, three roles you switch
 * between — mirrors the logo's own construction: a fixed mark with a
 * dashed orbit ring and an orange satellite crossing it. This is the
 * page's one deliberate signature moment; everything else stays quiet.
 *
 * Two independent rotations:
 *  - the role-chip ring, slow (44s), each chip counter-rotates to stay
 *    upright as its wrapper orbits
 *  - the satellite dot, faster (14s), same direction, unconnected to the
 *    chips — a literal nod to the logo's satellite crossing the C's gap
 */
export function OrbitVisual() {
  const reduceMotion = useReducedMotion();

  const ringSpin = reduceMotion
    ? { animate: { rotate: 0 }, transition: { duration: 0 } }
    : {
        animate: { rotate: 360 },
        transition: { duration: 44, repeat: Infinity, ease: "linear" as const },
      };

  const dotSpin = reduceMotion
    ? { animate: { rotate: 0 }, transition: { duration: 0 } }
    : {
        animate: { rotate: 360 },
        transition: { duration: 14, repeat: Infinity, ease: "linear" as const },
      };

  const counterSpin = reduceMotion
    ? { animate: { rotate: 0 }, transition: { duration: 0 } }
    : {
        animate: { rotate: -360 },
        transition: { duration: 44, repeat: Infinity, ease: "linear" as const },
      };

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[420px]"
      aria-hidden="true"
    >
      {/* dashed orbit path */}
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/30" />

      {/* satellite dot, faster orbit */}
      <motion.div className="absolute inset-0" {...dotSpin}>
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_rgba(247,98,6,0.55)]" />
      </motion.div>

      {/* role chips, slow orbit */}
      <motion.div className="absolute inset-0" {...ringSpin}>
        {roles.map((role) => (
          <div
            key={role.label}
            className="absolute left-1/2 top-1/2 h-0 w-0"
            style={{ transform: `rotate(${role.angle}deg) translate(0, -160px)` }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-primary shadow-resting"
                {...counterSpin}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {role.label}
              </motion.div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* center mark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col h-24 w-24 items-center justify-center rounded-full bg-primary font-display text-2xl text-white shadow-raised">
          <Wallet className="h-6 w-6" aria-hidden="true" />
          <span className="mt-1 text-[11px] font-medium">Your account</span>
        </div>
      </div>
    </div>
  );
}
