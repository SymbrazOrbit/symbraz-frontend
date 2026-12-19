"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, Loader2 } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { getAccessToken } from "@/lib/auth/token-storage";
import {
  getOnboardingComplete,
  getDashboardRoute,
} from "@/lib/onboarding-storage";
import { useOnboarding } from "@/hooks/useOnboarding";
import { RoleSelector } from "@/components/onboarding/role-selector";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Role = "learner" | "tutor" | "employer";

// false during server render / hydration, true afterwards, so localStorage is
// only read on the client without needing setState inside an effect.
const subscribeNoop = () => () => {};

export default function OnboardingPage() {
  const router = useRouter();
  const [selectedRoles, setSelectedRoles] = useState<Role[]>([]);
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const mutation = useOnboarding();

  useEffect(() => {
    const token = getAccessToken();

    if (!token) {
      router.push("/login");
      return;
    }

    const completed = getOnboardingComplete();
    if (completed) {
      const route = getDashboardRoute(completed.primaryRole);
      router.push(route);
    }
  }, [router]);

  // Only show the form to a signed-in user who hasn't finished onboarding.
  // Everyone else is being redirected by the effect above.
  if (!hydrated || !getAccessToken() || getOnboardingComplete()) {
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedRoles.length === 0) return;
    mutation.mutate(selectedRoles);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-bg px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-2xl rounded-lg border border-border bg-surface-card p-6 shadow-lg sm:p-10"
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
          Choose how you want to use Symbraz Orbit
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Select one or more roles to get started. You can add more roles to
          your account later from settings.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <AnimatePresence>
            {mutation.isError && (
              <motion.div
                initial={{ opacity: 0, y: -8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -8, height: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex items-start gap-2 overflow-hidden rounded-md border border-error/30 bg-error/5 px-4 py-3 text-sm text-error"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {mutation.error instanceof Error
                    ? mutation.error.message
                    : "Something went wrong. Please try again."}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          >
            <RoleSelector
              selectedRoles={selectedRoles}
              onChange={setSelectedRoles}
            />
          </motion.div>

          {selectedRoles.length === 0 && (
            <p className="text-xs text-text-secondary">
              Select at least one role to continue.
            </p>
          )}

          <motion.button
            type="submit"
            disabled={selectedRoles.length === 0 || mutation.isPending}
            whileHover={
              selectedRoles.length > 0 && !mutation.isPending
                ? { scale: 1.01 }
                : undefined
            }
            whileTap={
              selectedRoles.length > 0 && !mutation.isPending
                ? { scale: 0.98 }
                : undefined
            }
            className={cn(
              buttonVariants({ variant: "accent", size: "lg" }),
              "w-full",
            )}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Setting up your roles…
              </>
            ) : (
              `Continue as ${selectedRoles.length === 1 ? selectedRoles[0] : selectedRoles.length > 0 ? "selected roles" : "..."}`
            )}
          </motion.button>
        </form>

        <p className="mt-6 text-center text-xs text-text-secondary">
          Need help?{" "}
          <Link
            href="/help"
            className="font-medium text-primary hover:underline"
          >
            Check our guide
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
