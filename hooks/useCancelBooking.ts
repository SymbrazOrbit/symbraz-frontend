"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelBooking as cancelBookingApi } from "@/lib/api/bookings";
import { getBookingErrorMessage } from "@/lib/get-error-message";

export function useCancelBooking() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ bookingId, reason }: { bookingId: string; reason?: string }) =>
      cancelBookingApi(bookingId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
    },
  });

  return {
    cancelBooking: mutation.mutateAsync,
    isProcessing: mutation.isPending,
    isSuccess: mutation.isSuccess,
    error: mutation.isError ? getBookingErrorMessage(mutation.error) : null,
    reset: mutation.reset,
  };
}