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

export function setOnboardingComplete(roles: Role[]) {
  if (!isBrowser() || roles.length === 0) return;

  const data: OnboardingData = {
    roles,
    primaryRole: roles[0],
    completedAt: new Date().toISOString(),
  };

  localStorage.setItem(ONBOARDING_KEY, JSON.stringify(data));
}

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

export function clearOnboarding() {
  if (!isBrowser()) return;
  localStorage.removeItem(ONBOARDING_KEY);
}


export function getDashboardRoute(role: Role): string {
  return `/${role}/dashboard`;
}
