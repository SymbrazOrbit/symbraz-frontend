export interface PasswordCheck {
  label: string;
  passed: boolean;
}

export function checkPassword(password: string): PasswordCheck[] {
  return [
    { label: "At least 12 characters", passed: password.length >= 12 },
    {
      label: "Upper and lowercase letters",
      passed: /[a-z]/.test(password) && /[A-Z]/.test(password),
    },
    { label: "At least one number", passed: /\d/.test(password) },
    {
      label: "At least one special character",
      passed: /[^A-Za-z0-9]/.test(password),
    },
  ];
}
