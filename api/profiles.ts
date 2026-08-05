import { axiosInstance } from "./axios";


export async function createLearnerProfile(): Promise<void> {
  await axiosInstance.post("/learner-profiles/me");
}

export async function createTutorProfile(): Promise<void> {
  await axiosInstance.post("/tutor-profiles/me");
}

export async function createEmployerProfile(): Promise<void> {
  await axiosInstance.post("/employer-profiles/me");
}
