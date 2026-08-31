"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { PaymentFormData } from "@/types/payment";

interface PaymentFormBankProps {
  formData: PaymentFormData;
  onUpdateFormData: (data: Partial<PaymentFormData>) => void;
}

export function PaymentFormBank({
  formData,
  onUpdateFormData,
}: PaymentFormBankProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="p-4 rounded-lg bg-primary/5 border border-primary/20"
      >
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text-primary text-sm">
              Bank Transfer Instructions
            </p>
            <p className="text-xs text-text-secondary mt-2">
              Transfer details will be sent to your email immediately. Transfers typically take 2-3 business days to complete. Your booking will be confirmed once payment is received.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bank Details Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-4 rounded-lg bg-surface-bg border border-border"
      >
        <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-3">
          You will receive:
        </p>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>✓ Bank account details for transfer</li>
          <li>✓ Unique reference number</li>
          <li>✓ Transfer confirmation email</li>
        </ul>
      </motion.div>

      {/* Processing Time */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-lg bg-surface-bg"
      >
        <p className="text-xs uppercase tracking-wide text-text-secondary font-medium mb-2">
          Processing Time
        </p>
        <div className="space-y-1">
          <p className="text-sm font-medium text-text-primary">2-3 business days</p>
          <p className="text-xs text-text-secondary">
            Weekend and holiday transfers may take longer
          </p>
        </div>
      </motion.div>

      {/* Confirmation Checkbox */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-start gap-3 p-4 rounded-lg border-2 border-border hover:border-primary/50 transition-all"
      >
        <Checkbox
          id="bank-confirm"
          checked={formData.bankConfirmed === true}
          onCheckedChange={(checked) =>
            onUpdateFormData({ bankConfirmed: checked === true })
          }
          className="mt-1"
        />
        <div className="flex-1">
          <Label
            htmlFor="bank-confirm"
            className="text-sm font-medium text-text-primary cursor-pointer"
          >
            I understand bank transfers take 2-3 business days
          </Label>
          <p className="text-xs text-text-secondary mt-1">
            I&apos;ve read and accept the transfer processing timeline
          </p>
        </div>
      </motion.div>

      {/* Help Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xs text-text-secondary text-center py-3"
      >
        Need help? Check your email after confirming or contact support
      </motion.p>
    </motion.div>
  );
}
