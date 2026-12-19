"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Info, Loader2, X } from "lucide-react";
import { depositSchema, type DepositFormValues } from "@/schemas/deposit.schema";
import { useInitiateDeposit } from "@/hooks/useWallet";
import { CURRENCIES } from "@/lib/listing-options";
import { normalizeAmountString } from "@/lib/money";
import { getWalletErrorMessage } from "@/lib/get-error-message";
import { savePendingDeposit } from "@/lib/wallet-storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

const DEFAULT_CURRENCY = "NGN";
const IS_TEST_MODE = process.env.NEXT_PUBLIC_PAYSTACK_TEST_MODE === "true";

interface AddFundsModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: string;
  defaultCurrency?: string;
  defaultAmount?: string;
  /** Same-origin path to return to after a successful deposit. */
  returnTo?: string;
}

export function AddFundsModal(props: AddFundsModalProps) {
  // The dialog body mounts and unmounts with isOpen, so the form always
  // starts fresh each time the modal is opened.
  return (
    <AnimatePresence>
      {props.isOpen && <AddFundsDialog {...props} />}
    </AnimatePresence>
  );
}

function AddFundsDialog({
  onClose,
  role,
  defaultCurrency,
  defaultAmount,
  returnTo,
}: AddFundsModalProps) {
  const deposit = useInitiateDeposit();
  const [redirecting, setRedirecting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DepositFormValues>({
    resolver: zodResolver(depositSchema),
    defaultValues: {
      currency:
        defaultCurrency && (CURRENCIES as string[]).includes(defaultCurrency)
          ? defaultCurrency
          : DEFAULT_CURRENCY,
      amount: defaultAmount ?? "",
    },
  });

  const busy = deposit.isPending || redirecting;

  // Close on Escape (not while we are handing the user over to Paystack).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !busy) onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [busy, onClose]);

  // If the browser restores this page from its back/forward cache after the
  // user abandons Paystack, don't leave the form stuck on "Redirecting".
  useEffect(() => {
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) setRedirecting(false);
    }
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  async function onSubmit(values: DepositFormValues) {
    if (busy) return;
    setSubmitError(null);
    setNeedsVerification(false);

    try {
      const result = await deposit.mutateAsync({
        currency: values.currency,
        amount: normalizeAmountString(values.amount),
        description: "Wallet top-up",
      });

      // Fallback for when Paystack's redirect omits the query parameters.
      savePendingDeposit({ reference: result.reference, returnTo });
      setRedirecting(true);
      window.location.assign(result.authorizationUrl);
    } catch (error) {
      setNeedsVerification(
        axios.isAxiosError(error) && error.response?.status === 403
      );
      setSubmitError(getWalletErrorMessage(error, "deposit"));
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => {
        if (!busy) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-funds-title"
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-lg bg-surface-card"
      >
        <div className="flex items-start justify-between border-b border-border p-6">
          <div>
            <h2 id="add-funds-title" className="text-lg font-bold text-text-primary">
              Add funds
            </h2>
            <p className="mt-1 text-xs text-text-secondary">
              You&apos;ll complete the payment securely on Paystack.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close"
            className="text-text-secondary transition-colors hover:text-text-primary disabled:opacity-40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="space-y-4 p-6">
            <div>
              <Label htmlFor="deposit-currency">Currency</Label>
              <Select
                id="deposit-currency"
                disabled={busy}
                aria-invalid={!!errors.currency}
                {...register("currency")}
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              {errors.currency && (
                <p className="mt-1 text-xs text-error">{errors.currency.message}</p>
              )}
              <p className="mt-1 text-xs text-text-secondary">
                Which currencies can be charged depends on the payment
                provider&apos;s configuration.
              </p>
            </div>

            <div>
              <Label htmlFor="deposit-amount">Amount</Label>
              <Input
                id="deposit-amount"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="5000.00"
                autoFocus
                disabled={busy}
                aria-invalid={!!errors.amount}
                aria-describedby={errors.amount ? "deposit-amount-error" : undefined}
                {...register("amount")}
              />
              {errors.amount && (
                <p id="deposit-amount-error" className="mt-1 text-xs text-error">
                  {errors.amount.message}
                </p>
              )}
            </div>

            {IS_TEST_MODE && (
              <div className="flex gap-2 rounded-lg border border-primary/20 bg-primary/5 p-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-xs text-text-secondary">
                  <span className="font-medium text-text-primary">Test mode.</span>{" "}
                  Use Paystack&apos;s test card, for example 4084 0840 8408 4081
                  with any future expiry date and CVV 408. If a PIN or OTP is
                  requested, see Paystack&apos;s test-card documentation. No real
                  money is charged.
                </p>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                aria-live="assertive"
                className="flex items-start gap-2 rounded-lg border border-error/30 bg-error/5 p-3"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-error" />
                <div className="text-xs text-error">
                  <p>{submitError}</p>
                  {needsVerification && (
                    <Link
                      href={`/${role}/settings`}
                      className="mt-1 inline-block font-medium underline"
                    >
                      Go to Settings
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border p-6 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={onClose} disabled={busy}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {redirecting
                ? "Redirecting to Paystack..."
                : deposit.isPending
                  ? "Starting payment..."
                  : "Continue to Paystack"}
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
