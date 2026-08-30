"use client";

import { useCallback } from "react";
import type { BookingDetails, PaymentFormData } from "@/types/payment";
import { processPaymentWithEscrow } from "@/lib/mock-data/payment";

export function usePaymentProcessing() {
  const processPayment = useCallback(
    async (bookingDetails: BookingDetails, formData: PaymentFormData) => {
      try {
        const response = await processPaymentWithEscrow(bookingDetails, formData);
        return response;
      } catch (error) {
        throw new Error("Payment processing failed. Please try again.");
      }
    },
    []
  );

  return {
    processPayment,
  };
}
