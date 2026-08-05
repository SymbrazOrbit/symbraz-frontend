import { axiosInstance } from "./axios";

/**
 * Each role has its own profile creation endpoint. These functions are called
 * in parallel via Promise.all() in the onboarding mutation, not sequentially.
 */

export async function createLearnerProfile(): Promise<void> {
  await axiosInstance.post("/learner-profiles/me");
}

export async function createTutorProfile(): Promise<void> {
  await axiosInstance.post("/tutor-profiles/me");
}

export async function createEmployerProfile(): Promise<void> {
  await axiosInstance.post("/employer-profiles/me");
}
