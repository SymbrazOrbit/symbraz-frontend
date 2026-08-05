type Role = "learner" | "tutor" | "employer";

const ONBOARDING_KEY = "symbraz_onboarding";

interface OnboardingData {
  roles: Role[];
  primaryRole: Role;
  completedAt: string;
}

function isBrowser() {
  return typeof window !== "undefined";
}

/**
 * Mark onboarding as complete. Stores which roles were selected and which
 * is the primary (first-selected) role for dashboard routing.
 */
export function setOnboardingComplete(roles: Role[]) {
  if (!isBrowser() || roles.length === 0) return;

  const data: OnboardingData = {
    roles,
    primaryRole: roles[0],
    completedAt: new Date().toISOString(),
  };

  localStorage.setItem(ONBOARDING_KEY, JSON.stringify(data));
}

/**
 * Check if onboarding is complete. Returns null if not done, or the stored
 * onboarding data (roles + primary role) if it is.
 */
export function getOnboardingComplete(): OnboardingData | null {
  if (!isBrowser()) return null;

  const stored = localStorage.getItem(ONBOARDING_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as OnboardingData;
  } catch {
    return null;
  }
}

/**
 * Clear onboarding data (used on logout, testing, or if user needs to re-onboard).
 */
export function clearOnboarding() {
  if (!isBrowser()) return;
  localStorage.removeItem(ONBOARDING_KEY);
}

/**
 * Get the dashboard route for a role. Assumes routes follow the pattern:
 * /{role}/dashboard (e.g., /learner/dashboard, /tutor/dashboard, /employer/dashboard).
 * Adjust if your actual routes differ.
 */
export function getDashboardRoute(role: Role): string {
  return `/${role}/dashboard`;
}
