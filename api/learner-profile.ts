import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { LearnerProfileFull, UpdateLearnerProfilePayload } from "@/types/learner-profile";

/**
 * Backend: GET /learner-profiles/me
 */
export async function getMyLearnerProfile(): Promise<LearnerProfileFull> {
  const { data } = await axiosInstance.get("/learner-profiles/me");
  return unwrapResponse<LearnerProfileFull>(data);
}

/**
 * Backend: PATCH /learner-profiles/me
 */
export async function updateMyLearnerProfile(
  payload: UpdateLearnerProfilePayload
): Promise<LearnerProfileFull> {
  const { data } = await axiosInstance.patch("/learner-profiles/me", payload);
  return unwrapResponse<LearnerProfileFull>(data);
}