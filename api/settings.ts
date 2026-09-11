import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type { DashboardUser } from "@/hooks/useDashboardUser";
import type {
  ProfileVisibilitySettings,
  UpdateVisibilitySettingsPayload,
} from "@/types/settings";

/**
 * Backend: PATCH /users/me
 * Only country/state/city/timezone/preferredLanguage are editable through
 * this endpoint per UpdateUserDto - name/email/phone are not editable here.
 */
export interface UpdateUserPayload {
  country?: string;
  state?: string;
  city?: string;
  timezone?: string;
  preferredLanguage?: string;
}

export async function updateCurrentUser(
  payload: UpdateUserPayload
): Promise<DashboardUser> {
  const { data } = await axiosInstance.patch("/users/me", payload);
  return unwrapResponse<DashboardUser>(data);
}

/**
 * Backend: GET /profile/visibility/me
 */
export async function getMyVisibilitySettings(): Promise<ProfileVisibilitySettings> {
  const { data } = await axiosInstance.get("/profile/visibility/me");
  return unwrapResponse<ProfileVisibilitySettings>(data);
}

/**
 * Backend: PATCH /profile/visibility/me
 */
export async function updateMyVisibilitySettings(
  payload: UpdateVisibilitySettingsPayload
): Promise<ProfileVisibilitySettings> {
  const { data } = await axiosInstance.patch("/profile/visibility/me", payload);
  return unwrapResponse<ProfileVisibilitySettings>(data);
}
