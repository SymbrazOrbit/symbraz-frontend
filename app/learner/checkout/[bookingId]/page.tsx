"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { getMockBookingDetails } from "@/lib/mock-data/payment";
import {
  getTestCardData,
  getTestBankData,
  getTestCryptoData,
  getTestMobileData,
} from "@/lib/test-data-helper";
import { useCheckoutForm } from "@/hooks/useCheckoutForm";
import { usePaymentProcessing } from "@/hooks/usePaymentProcessing";
import { OrderSummary } from "@/components/checkout/order-summary";
import { PaymentMethodSelector } from "@/components/checkout/payment-method-selector";
import { PaymentFormCard } from "@/components/checkout/payment-form-card";
import { PaymentFormBank } from "@/components/checkout/payment-form-bank";
import { PaymentFormCrypto } from "@/components/checkout/payment-form-crypto";
import { PaymentFormMobile } from "@/components/checkout/payment-form-mobile";
import { PaymentSecurity } from "@/components/checkout/payment-security";
import { ConfirmationState } from "@/components/checkout/confirmation-state";
import type { BookingDetails } from "@/types/payment";

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = (params?.bookingId as string) || "";

  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmationState, setConfirmationState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const checkoutForm = useCheckoutForm();
  const { processPayment } = usePaymentProcessing();

  // Load booking details
  useEffect(() => {
    try {
      const bookingDetails = getMockBookingDetails(bookingId);
      setBooking(bookingDetails);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load booking details"
      );
    }
  }, [bookingId]);

  // Handle payment submission
  const handleCompletePayment = async () => {
    if (!booking || !checkoutForm.isFormValid()) return;

    setConfirmationState("loading");
    setPaymentError(null);

    try {
      const response = await processPayment(booking, checkoutForm.state.formData);

      if (response.success) {
        checkoutForm.setPaymentResponse(response.data);
        setConfirmationState("success");
        
        // Auto-redirect after 3 seconds
        setTimeout(() => {
          router.push("/learner/bookings");
        }, 3000);
      } else {
        setPaymentError(response.data.message);
        setConfirmationState("error");
      }
    } catch (err) {
      setPaymentError(
        err instanceof Error
          ? err.message
          : "An error occurred during payment processing"
      );
      setConfirmationState("error");
    }
  };

  // Handle retry
  const handleRetry = () => {
    setConfirmationState("idle");
    setPaymentError(null);
    checkoutForm.setError(null);
  };

  // Auto-fill test data
  const handleAutoFillTestData = () => {
    let testData = {};

    switch (checkoutForm.state.paymentMethod) {
      case "card":
        testData = getTestCardData("success");
        break;
      case "bank":
        testData = getTestBankData();
        break;
      case "crypto":
        testData = getTestCryptoData("USDT");
        break;
      case "mobile":
        testData = getTestMobileData("NG");
        break;
    }

    checkoutForm.updateFormData(testData);
  };

  // Error: booking not found
  if (error && !booking) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 bg-surface-bg">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <h1 className="text-2xl font-bold text-text-primary mb-4">
            Booking Expired
          </h1>
          <p className="text-text-secondary mb-6">{error}</p>
          <Link
            href="/learner/search"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to search
          </Link>
        </motion.div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-bg">
        <div className="text-text-secondary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-bg py-8 px-4">
      {/* Confirmation Modal */}
      <ConfirmationState
        state={confirmationState as "loading" | "success" | "error"}
        booking={booking}
        errorMessage={paymentError || undefined}
        onRetry={handleRetry}
      />

      <div className="mx-auto max-w-7xl">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href={`/learner/booking/${booking.tutorId}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to booking
          </Link>
        </motion.div>

        {/* Page Title */}
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-text-primary mb-2"
        >
          Complete Your Payment
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-text-secondary mb-8"
        >
          Step 2 of 2: Secure Payment
        </motion.p>

        {/* Main Layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Method Selection */}
            <PaymentMethodSelector
              selectedMethod={checkoutForm.state.paymentMethod}
              onSelectMethod={checkoutForm.setPaymentMethod}
            />

            {/* Auto-Fill Test Data Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleAutoFillTestData}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 font-medium transition-all text-sm"
            >
              <Zap className="h-4 w-4" />
              Quick Test: Auto-Fill Sample Data
            </motion.button>

            {/* Dynamic Payment Form */}
            {checkoutForm.state.paymentMethod === "card" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg border border-border bg-surface-card p-6"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-6">
                  Card Details
                </h3>
                <PaymentFormCard
                  formData={checkoutForm.state.formData}
                  onUpdateFormData={checkoutForm.updateFormData}
                />
              </motion.div>
            )}

            {checkoutForm.state.paymentMethod === "bank" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg border border-border bg-surface-card p-6"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-6">
                  Bank Transfer
                </h3>
                <PaymentFormBank
                  formData={checkoutForm.state.formData}
                  onUpdateFormData={checkoutForm.updateFormData}
                />
              </motion.div>
            )}

            {checkoutForm.state.paymentMethod === "crypto" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg border border-border bg-surface-card p-6"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-6">
                  Cryptocurrency Payment
                </h3>
                <PaymentFormCrypto
                  formData={checkoutForm.state.formData}
                  onUpdateFormData={checkoutForm.updateFormData}
                  bookingDetails={booking}
                />
              </motion.div>
            )}

            {checkoutForm.state.paymentMethod === "mobile" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg border border-border bg-surface-card p-6"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-6">
                  Mobile Money
                </h3>
                <PaymentFormMobile
                  formData={checkoutForm.state.formData}
                  onUpdateFormData={checkoutForm.updateFormData}
                />
              </motion.div>
            )}

            {/* Security Info */}
            <PaymentSecurity />
          </div>

          {/* Summary Column */}
          <div className="lg:col-span-1 space-y-6">
            <OrderSummary booking={booking} />

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3 rounded-lg border border-border bg-surface-card p-6"
            >
              <motion.button
                whileHover={{ scale: checkoutForm.isFormValid() ? 1.02 : 1 }}
                whileTap={{ scale: checkoutForm.isFormValid() ? 0.98 : 1 }}
                onClick={handleCompletePayment}
                disabled={!checkoutForm.isFormValid()}
                className={`
                  w-full py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2
                  ${
                    checkoutForm.isFormValid()
                      ? "bg-primary text-white hover:bg-primary/90 cursor-pointer"
                      : "bg-text-secondary/10 text-text-secondary/50 cursor-not-allowed"
                  }
                `}
              >
                Confirm & Book · ${booking.totalCost.toFixed(2)}
              </motion.button>

              <Link
                href={`/learner/booking/${booking.tutorId}`}
                className="block text-center rounded-lg px-4 py-3 font-medium text-text-primary border border-border hover:bg-surface-bg transition-colors"
              >
                Back to Booking
              </Link>

              {!checkoutForm.isFormValid() && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-center text-text-secondary pt-2"
                >
                  Click "Quick Test: Auto-Fill Sample Data" above or confirm your {checkoutForm.state.paymentMethod} details to continue
                </motion.p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
