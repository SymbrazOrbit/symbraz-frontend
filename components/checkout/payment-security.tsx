"use client";

import { motion } from "framer-motion";
import { Shield, Lock, CheckCircle2 } from "lucide-react";

export function PaymentSecurity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="rounded-lg border border-border bg-surface-card p-6 space-y-6"
    >
      <h3 className="text-lg font-semibold text-text-primary flex items-center gap-2">
        <Lock className="h-5 w-5 text-primary" />
        Secure Payment
      </h3>

      {/* Security Features */}
      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-3"
        >
          <Shield className="h-5 w-5 text-success shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text-primary text-sm">
              PCI DSS Compliant
            </p>
            <p className="text-xs text-text-secondary">
              We meet the highest payment security standards
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45 }}
          className="flex gap-3"
        >
          <Lock className="h-5 w-5 text-success shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text-primary text-sm">
              SSL Encryption
            </p>
            <p className="text-xs text-text-secondary">
              Your payment info is encrypted end-to-end
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-3"
        >
          <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text-primary text-sm">
              Money-Back Guarantee
            </p>
            <p className="text-xs text-text-secondary">
              Full refund if the tutor doesn&apos;t deliver
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55 }}
          className="flex gap-3"
        >
          <Shield className="h-5 w-5 text-success shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text-primary text-sm">
              Escrow Protection
            </p>
            <p className="text-xs text-text-secondary">
              Payment held until you confirm session is complete
            </p>
          </div>
        </motion.div>
      </div>

      {/* Privacy Notice */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="pt-4 border-t border-border"
      >
        <p className="text-xs text-text-secondary text-center">
          🔒 Your information is never stored, shared, or sold
        </p>
      </motion.div>
    </motion.div>
  );
}
