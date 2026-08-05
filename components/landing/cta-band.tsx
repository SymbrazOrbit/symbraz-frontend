"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="bg-primary py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center"
      >
        <span className="h-2 w-2 rounded-full bg-accent" />
        <h2 className="font-display text-2xl leading-snug text-white sm:text-3xl">
          One account. Every role you&apos;ll ever need.
        </h2>
        <p className="max-w-md text-sm text-white/70">
          Set up in a few minutes. Add another role later, whenever you&apos;re
          ready.
        </p>
        <Link
          href="/signup"
          className={buttonVariants({ variant: "accent", size: "lg" })}
        >
          Get started free
        </Link>
      </motion.div>
    </section>
  );
}
