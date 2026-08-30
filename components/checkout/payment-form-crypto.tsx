"use client";

import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { PaymentFormData, BookingDetails } from "@/types/payment";

interface PaymentFormCryptoProps {
  formData: PaymentFormData;
  onUpdateFormData: (data: Partial<PaymentFormData>) => void;
  bookingDetails: BookingDetails;
}

const CRYPTOS = [
  { id: "usdt", label: "USDT", network: "Ethereum" },
  { id: "usdc", label: "USDC", network: "Ethereum" },
  { id: "eth", label: "Ethereum", network: "Ethereum" },
  { id: "btc", label: "Bitcoin", network: "Bitcoin" },
];

// Mock wallet address
const WALLET_ADDRESS = "0x742d35Cc6634C0532925a3b844Bc9e7595f42cA";

export function PaymentFormCrypto({
  formData,
  onUpdateFormData,
  bookingDetails,
}: PaymentFormCryptoProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(WALLET_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Mock crypto conversion rates
  const getConversionRate = (crypto: string): number => {
    const rates: Record<string, number> = {
      usdt: 1.0,
      usdc: 1.0,
      eth: 0.0005,
      btc: 0.00002,
    };
    return rates[crypto] || 1.0;
  };

  const cryptoAmount = formData.cryptoType
    ? (bookingDetails.totalCost * getConversionRate(formData.cryptoType)).toFixed(6)
    : "0.00000";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Crypto Selection */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Select Cryptocurrency
        </label>
        <select
          value={formData.cryptoType || ""}
          onChange={e => onUpdateFormData({ cryptoType: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border-2 border-border bg-surface-bg text-text-primary focus:border-primary focus:outline-none transition-all"
        >
          <option value="">Choose cryptocurrency...</option>
          {CRYPTOS.map(crypto => (
            <option key={crypto.id} value={crypto.id}>
              {crypto.label} ({crypto.network})
            </option>
          ))}
        </select>
      </div>

      {/* Amount Display */}
      {formData.cryptoType && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 rounded-lg bg-primary/5 border border-primary/20"
        >
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-2">
            Amount to Send
          </p>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-primary">{cryptoAmount}</p>
            <p className="text-sm text-text-secondary">
              ≈ ${bookingDetails.totalCost.toFixed(2)} USD
            </p>
          </div>
        </motion.div>
      )}

      {/* Wallet Address */}
      {formData.cryptoType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <label className="block text-sm font-medium text-text-primary">
            Send to Wallet Address
          </label>

          <div className="flex gap-2">
            <div className="flex-1 px-4 py-3 rounded-lg border-2 border-border bg-surface-bg">
              <p className="text-sm font-mono text-text-primary break-all">
                {WALLET_ADDRESS}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyAddress}
              className="px-4 py-3 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors flex items-center gap-2 shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* QR Code Info */}
      {formData.cryptoType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-lg bg-surface-bg border border-border text-center"
        >
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-3">
            QR Code
          </p>
          <div className="bg-white p-4 rounded inline-block">
            <div className="w-48 h-48 bg-gray-300 flex items-center justify-center rounded">
              <span className="text-sm text-text-secondary">[QR Code]</span>
            </div>
          </div>
          <p className="text-xs text-text-secondary mt-2">
            Scan with your wallet to send payment
          </p>
        </motion.div>
      )}

      {/* Confirmation Info */}
      {formData.cryptoType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-lg bg-success/5 border border-success/20"
        >
          <p className="text-sm font-medium text-text-primary mb-2">
            Payment Confirmation
          </p>
          <p className="text-xs text-text-secondary">
            Your booking will be confirmed once we detect the transaction on the blockchain. This typically takes 1-5 minutes.
          </p>
        </motion.div>
      )}

      {/* Help */}
      {formData.cryptoType && (
        <p className="text-xs text-text-secondary text-center">
          Having trouble? Contact support with your transaction hash
        </p>
      )}

      {/* Confirmation Checkbox */}
      {formData.cryptoType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-3 p-4 rounded-lg border-2 border-border"
        >
          <Checkbox
            id="crypto-confirm"
            checked={formData.confirmCryptoWarning === true}
            onCheckedChange={(checked) =>
              onUpdateFormData({ confirmCryptoWarning: checked === true })
            }
            className="mt-1"
          />
          <Label
            htmlFor="crypto-confirm"
            className="text-sm text-text-primary cursor-pointer flex-1"
          >
            I have sent the exact amount and understand crypto transactions are irreversible
          </Label>
        </motion.div>
      )}
    </motion.div>
  );
}
