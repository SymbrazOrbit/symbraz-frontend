"use client";

import { motion } from "framer-motion";
import { CreditCard, Building2, Bitcoin, Smartphone } from "lucide-react";
import type { PaymentMethod } from "@/types/payment";

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod;
  onSelectMethod: (method: PaymentMethod) => void;
}

const METHODS: Array<{
  id: PaymentMethod;
  label: string;
  description: string;
  icon: React.ReactNode;
  speed: string;
}> = [
  {
    id: "card",
    label: "Credit/Debit Card",
    description: "Visa, Mastercard, American Express",
    icon: <CreditCard className="h-5 w-5" />,
    speed: "Instant",
  },
  {
    id: "bank",
    label: "Bank Transfer",
    description: "Direct from your bank account",
    icon: <Building2 className="h-5 w-5" />,
    speed: "2-3 business days",
  },
  {
    id: "crypto",
    label: "Cryptocurrency",
    description: "USDT, USDC, ETH, BTC",
    icon: <Bitcoin className="h-5 w-5" />,
    speed: "1-5 minutes",
  },
  {
    id: "mobile",
    label: "Mobile Money",
    description: "MTN, Airtel, Vodafone, etc.",
    icon: <Smartphone className="h-5 w-5" />,
    speed: "Instant",
  },
];

export function PaymentMethodSelector({
  selectedMethod,
  onSelectMethod,
}: PaymentMethodSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg border border-border bg-surface-card p-6 space-y-4"
    >
      <h3 className="text-lg font-semibold text-text-primary">Payment Method</h3>

      <div className="space-y-2">
        {METHODS.map((method, index) => (
          <motion.button
            key={method.id}
            onClick={() => onSelectMethod(method.id)}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              w-full rounded-lg border-2 p-4 text-left transition-all
              ${selectedMethod === method.id
                ? "border-primary bg-primary/5"
                : "border-border bg-surface-bg hover:border-primary/50"
              }
            `}
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-3 flex-1">
                <div
                  className={`h-5 w-5 mt-0.5 shrink-0 ${
                    selectedMethod === method.id
                      ? "text-primary"
                      : "text-text-secondary"
                  }`}
                >
                  {method.icon}
                </div>
                <div>
                  <p className="font-medium text-text-primary">{method.label}</p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {method.description}
                  </p>
                  <p className="text-xs text-accent mt-1">
                    {method.speed}
                  </p>
                </div>
              </div>

              {/* Radio Button */}
              <div
                className={`
                  h-5 w-5 rounded-full border-2 shrink-0 mt-1 transition-all
                  ${selectedMethod === method.id
                    ? "border-primary bg-primary"
                    : "border-text-secondary/30"
                  }
                `}
              />
            </div>
          </motion.button>
        ))}
      </div>

      <p className="text-xs text-text-secondary pt-4 border-t border-border">
        All payment methods are encrypted and secure. Your information is never stored on our servers.
      </p>
    </motion.div>
  );
}
