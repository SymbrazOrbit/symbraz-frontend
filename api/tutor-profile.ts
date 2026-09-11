import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { TutorProfileFull, UpdateTutorProfilePayload } from "@/types/tutor-profile";

/**
 * Backend: GET /tutor-profiles/me
 * Top-level fields only (education/certs/portfolio have their own
 * endpoints, already used on the verification page and future portfolio
 * management pages).
 */
export async function getMyTutorProfileFull(): Promise<TutorProfileFull> {
  const { data } = await axiosInstance.get("/tutor-profiles/me");
  return unwrapResponse<TutorProfileFull>(data);
}

/**
 * Backend: PATCH /tutor-profiles/me
 */
export async function updateMyTutorProfileFull(
  payload: UpdateTutorProfilePayload
): Promise<TutorProfileFull> {
  const { data } = await axiosInstance.patch("/tutor-profiles/me", payload);
  return unwrapResponse<TutorProfileFull>(data);
}
