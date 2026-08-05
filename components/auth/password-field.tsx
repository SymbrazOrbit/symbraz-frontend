"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { checkPassword } from "@/lib/password-strength";
import { cn } from "@/lib/utils";

interface PasswordFieldProps {
  registration: UseFormRegisterReturn;
  value: string;
  error?: string;
}

const STRENGTH_LABELS = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = [
  "bg-error",
  "bg-error",
  "bg-warning",
  "bg-primary-light",
  "bg-success",
];

export function PasswordField({ registration, value, error }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const checks = checkPassword(value);
  const score = checks.filter((c) => c.passed).length;

  return (
    <div>
      <Label htmlFor="password">Password</Label>
      <div className="relative">
        <Input
          id="password"
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          className="pr-11"
          aria-invalid={!!error}
          aria-describedby="password-requirements"
          {...registration}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary transition-colors hover:text-primary"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}

      {value.length > 0 && (
        <div className="mt-2.5">
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-1 flex-1 overflow-hidden rounded-full bg-border"
              >
                <div
                  className={cn(
                    "h-full transition-all duration-300 ease-out",
                    i < score ? STRENGTH_COLORS[score] : "bg-transparent"
                  )}
                  style={{ width: i < score ? "100%" : "0%" }}
                />
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-xs font-medium text-text-secondary">
            {STRENGTH_LABELS[score]}
          </p>
        </div>
      )}

      <ul
        id="password-requirements"
        className="mt-2 grid grid-cols-1 gap-y-1 sm:grid-cols-2"
      >
        {checks.map((check) => (
          <li
            key={check.label}
            className={cn(
              "text-xs transition-colors",
              check.passed ? "text-success" : "text-text-secondary"
            )}
          >
            {check.passed ? "✓" : "·"} {check.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
