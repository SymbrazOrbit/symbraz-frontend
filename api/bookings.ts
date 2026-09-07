import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { TutorBooking } from "@/types/tutor-booking";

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