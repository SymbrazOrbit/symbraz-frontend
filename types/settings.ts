// Mirrors ProfileVisibilitySetting / UpdateVisibilitySettingsDto and the
// Verification endpoints, confirmed from GET /docs-json.

export type VisibilityLevel =
  | "public"
  | "registered_users"
  | "connections_only"
  | "employers_only"
  | "private";

export interface ProfileVisibilitySettings {
  profileVisibility: VisibilityLevel;
  portfolioVisibility: VisibilityLevel;
  contactInfoVisibility: VisibilityLevel;
  calendarVisibility: VisibilityLevel;
  reviewsVisibility: VisibilityLevel;
  onlineStatusVisibility: VisibilityLevel;
}

export type UpdateVisibilitySettingsPayload = Partial<ProfileVisibilitySettings>;

export const VISIBILITY_OPTIONS: { value: VisibilityLevel; label: string }[] = [
  { value: "public", label: "Public" },
  { value: "registered_users", label: "Registered users" },
  { value: "connections_only", label: "Connections only" },
  { value: "employers_only", label: "Employers only" },
  { value: "private", label: "Private" },
];
