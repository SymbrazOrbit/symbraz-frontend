"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// NOTE: There is no self-service password reset endpoint on the API yet
// (see auth.controller.ts - only /auth/login, /register, /refresh, /logout
// exist). Rather than leave the "Forgot password?" link on the login page
// pointing at a 404, this page is honest about the current state and routes
// the person to support instead of pretending to send a reset email.
export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-lg sm:p-10"
      >
        <Link href="/" className="mb-8 flex items-center gap-2">
          <svg
            width="26"
            height="26"
            viewBox="0 0 60 60"
            aria-hidden="true"
            className="text-gray-900"
          >
            <circle
              cx="28"
              cy="28"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
            />
            <ellipse
              cx="28"
              cy="28"
              rx="21"
              ry="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="2 2"
              transform="rotate(-20 28 28)"
            />
            <circle cx="43" cy="21" r="2.4" fill="currentColor" />
          </svg>

          <span className="text-xs font-semibold tracking-wide text-gray-900">
            Orbit
          </span>
        </Link>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
          <Mail className="h-5 w-5 text-primary" />
        </div>

        <h1 className="mt-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
          Reset your password
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Self-service password reset isn&apos;t available yet. In the
          meantime, our support team can verify your identity and help you
          regain access to your account.
        </p>

        <a
          href="mailto:support@symbraz.com?subject=Password%20reset%20request"
          className={cn(buttonVariants({ variant: "accent", size: "lg" }), "mt-6 w-full")}
        >
          Contact support
        </a>

        <p className="mt-6 text-center text-xs text-text-secondary">
          Remembered your password?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Back to login
          </Link>
        </p>
      </motion.div>
    </main>
  );
}