import { axiosInstance } from "./axios";
import type { Booking, CreateBookingPayload } from "@/types/booking";

interface ApiEnvelope<T> {
  success: boolean;
  statusCode: number;
  data: T;
  meta: { timestamp: string };
}

/**
 * Create a booking against a published service listing. This is also the
 * "payment" step: the API debits the learner's wallet balance into escrow
 * immediately (there is no separate card/bank/crypto checkout endpoint), so
 * this call fails with 402/400-shaped errors if the wallet balance is too
 * low - the caller should check GET /wallet/me/balances first and offer a
 * top-up if needed.
 * Backend: POST /bookings
 */
export async function createBooking(
  payload: CreateBookingPayload
): Promise<Booking> {
  const { data } = await axiosInstance.post<ApiEnvelope<Booking>>(
    "/bookings",
    payload
  );

  return data.data;
}

/**
 * Backend: GET /bookings/me
 */
export async function listMyBookings(): Promise<Booking[]> {
  const { data } = await axiosInstance.get<ApiEnvelope<Booking[]>>(
    "/bookings/me"
  );

  return data.data;
}

/**
 * Backend: GET /bookings/:id
 */
export async function getBooking(bookingId: string): Promise<Booking> {
  const { data } = await axiosInstance.get<ApiEnvelope<Booking>>(
    `/bookings/${bookingId}`
  );

  return data.data;
}

/**
 * Backend: PATCH /bookings/:id/cancel
 */
export async function cancelBooking(
  bookingId: string,
  reason?: string
): Promise<Booking> {
  const { data } = await axiosInstance.patch<ApiEnvelope<Booking>>(
    `/bookings/${bookingId}/cancel`,
    { reason }
  );

  return data.data;
}