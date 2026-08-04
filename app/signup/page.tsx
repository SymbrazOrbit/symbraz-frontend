"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { RegisterForm } from "@/components/auth/register-form";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-bg px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-xl rounded-lg border border-border bg-surface-card p-6 shadow-lg sm:p-10"
      >
        <Link href="/" className="mb-8 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
            C
          </span>
          <span className="text-xs font-semibold tracking-wide text-primary">
            SYMBRAZ<span className="text-accent"> ORBIT</span>
          </span>
        </Link>

        <h1 className="text-2xl font-semibold text-primary sm:text-3xl">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Set up your account in a couple of minutes — you&apos;ll choose how
          you want to use Symbraz Orbit right after.
        </p>

        <div className="mt-8">
          <RegisterForm />
        </div>
      </motion.div>
    </main>
  );
}
