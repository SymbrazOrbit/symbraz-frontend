import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { TutorBooking } from "@/types/tutor-booking";
import type { Booking, CreateBookingPayload } from "@/types/booking";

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
  const { data } = await axiosInstance.post("/bookings", payload);
  return unwrapResponse<Booking>(data);
}

/**
 * Confirmed live in the backend (tag: "Learning Marketplace").
 * Returns every booking the caller is party to, as learner or tutor -
 * callers filter client-side for the role they're viewing as.
 */
export async function listMyBookings(): Promise<TutorBooking[]> {
  const { data } = await axiosInstance.get("/bookings/me");
  return unwrapResponse<TutorBooking[]>(data);
}

export async function getBooking(id: string): Promise<TutorBooking> {
  const { data } = await axiosInstance.get(`/bookings/${id}`);
  return unwrapResponse<TutorBooking>(data);
}

export async function acceptBooking(id: string): Promise<TutorBooking> {
  const { data } = await axiosInstance.patch(`/bookings/${id}/accept`);
  return unwrapResponse<TutorBooking>(data);
}

export async function declineBooking(
  id: string,
  reason?: string
): Promise<TutorBooking> {
  const { data } = await axiosInstance.patch(`/bookings/${id}/decline`, {
    reason,
  });
  return unwrapResponse<TutorBooking>(data);
}

export async function cancelBooking(
  id: string,
  reason?: string
): Promise<TutorBooking> {
  const { data } = await axiosInstance.patch(`/bookings/${id}/cancel`, {
    reason,
  });
  return unwrapResponse<TutorBooking>(data);
}

/**
 * Two-party confirmation: escrow only releases once both learner and
 * tutor have called this on the same booking.
 */
export async function completeBooking(id: string): Promise<TutorBooking> {
  const { data } = await axiosInstance.patch(`/bookings/${id}/complete`);
  return unwrapResponse<TutorBooking>(data);
}

export async function disputeBooking(
  id: string,
  reason: string
): Promise<TutorBooking> {
  const { data } = await axiosInstance.patch(`/bookings/${id}/dispute`, {
    reason,
  });
  return unwrapResponse<TutorBooking>(data);
}