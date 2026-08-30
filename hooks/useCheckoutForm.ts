"use client";

import { useState, useCallback } from "react";
import type { CheckoutState, PaymentFormData, PaymentMethod } from "@/types/payment";

export function useCheckoutForm() {
  const [state, setState] = useState<CheckoutState>({
    paymentMethod: "card",
    formData: {},
    isProcessing: false,
    isComplete: false,
    error: null,
    paymentResponse: null,
  });

  const setPaymentMethod = useCallback((method: PaymentMethod) => {
    setState(prev => ({
      ...prev,
      paymentMethod: method,
      formData: {}, // Reset form when changing method
      error: null,
    }));
  }, []);

  const updateFormData = useCallback((data: Partial<PaymentFormData>) => {
    setState(prev => ({
      ...prev,
      formData: { ...prev.formData, ...data },
      error: null,
    }));
  }, []);

  const setIsProcessing = useCallback((isProcessing: boolean) => {
    setState(prev => ({
      ...prev,
      isProcessing,
    }));
  }, []);

  const setIsComplete = useCallback((isComplete: boolean) => {
    setState(prev => ({
      ...prev,
      isComplete,
    }));
  }, []);

  const setError = useCallback((error: string | null) => {
    setState(prev => ({
      ...prev,
      error,
    }));
  }, []);

  const setPaymentResponse = useCallback((response: any) => {
    setState(prev => ({
      ...prev,
      paymentResponse: response,
    }));
  }, []);

  const isCardFormValid = useCallback(() => {
    return state.formData.cardConfirmed === true;
  }, [state.formData]);

  const isBankFormValid = useCallback(() => {
    return state.formData.bankConfirmed === true;
  }, [state.formData]);

  const isCryptoFormValid = useCallback(() => {
    return (
      !!state.formData.cryptoType &&
      state.formData.confirmCryptoWarning === true
    );
  }, [state.formData]);

  const isMobileFormValid = useCallback(() => {
    return state.formData.mobileConfirmed === true;
  }, [state.formData]);

  const isFormValid = useCallback(() => {
    switch (state.paymentMethod) {
      case "card":
        return isCardFormValid();
      case "bank":
        return isBankFormValid();
      case "crypto":
        return isCryptoFormValid();
      case "mobile":
        return isMobileFormValid();
      default:
        return false;
    }
  }, [
    state.paymentMethod,
    isCardFormValid,
    isBankFormValid,
    isCryptoFormValid,
    isMobileFormValid,
  ]);

  const reset = useCallback(() => {
    setState({
      paymentMethod: "card",
      formData: {},
      isProcessing: false,
      isComplete: false,
      error: null,
      paymentResponse: null,
    });
  }, []);

  return {
    state,
    setPaymentMethod,
    updateFormData,
    setIsProcessing,
    setIsComplete,
    setError,
    setPaymentResponse,
    isFormValid,
    reset,
  };
}
