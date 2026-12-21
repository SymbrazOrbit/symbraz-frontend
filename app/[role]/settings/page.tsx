"use client";

export const dynamic = "force-static";
export const dynamicParams = false;

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Mail, Phone, Settings as SettingsIcon } from "lucide-react";
import { useDashboardUser } from "@/hooks/useDashboardUser";
import {
  useUpdateProfile,
  useVisibilitySettings,
  useUpdateVisibilitySettings,
  useRequestEmailVerification,
  useConfirmEmailVerification,
  useRequestPhoneVerification,
  useConfirmPhoneVerification,
} from "@/hooks/useSettings";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import {
  RESEND_COOLDOWN_SECONDS,
  getVerificationErrorMessage,
  isRateLimited,
} from "@/lib/verification-errors";
import { useCooldown } from "@/hooks/useCooldown";
import { DevCodeBanner } from "@/components/verification/dev-code-banner";
import type { VerificationRequestResult } from "@/lib/api/verification";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { TIMEZONES, LANGUAGES } from "@/lib/listing-options";
import { VISIBILITY_OPTIONS } from "@/types/settings";
import type { VisibilityLevel } from "@/types/settings";

function VerificationRow({
  label,
  icon,
  isVerified,
  onRequest,
  onConfirm,
  isRequesting,
  isConfirming,
}: {
  label: string;
  icon: React.ReactNode;
  isVerified: boolean;
  onRequest: () => Promise<VerificationRequestResult>;
  onConfirm: (code: string) => Promise<unknown>;
  isRequesting: boolean;
  isConfirming: boolean;
}) {
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [devCode, setDevCode] = useState<string | undefined>();
  const cooldown = useCooldown(RESEND_COOLDOWN_SECONDS);

  async function handleRequest() {
    setError(null);
    try {
      const result = await onRequest();
      setCodeSent(true);
      setDevCode(result.devCode);
      cooldown.start();
    } catch (err) {
      setError(getVerificationErrorMessage(err));
      if (isRateLimited(err)) {
        // A code was requested very recently and is still usable.
        setCodeSent(true);
        cooldown.start();
      }
    }
  }

  async function handleConfirm() {
    setError(null);
    if (!code.trim()) {
      setError("Enter the code you received.");
      return;
    }
    try {
      // Resolves only once the backend accepted the code AND the refreshed
      // user data reports this contact as verified.
      await onConfirm(code.trim());
      setCodeSent(false);
      setCode("");
      setDevCode(undefined);
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="border-b border-border py-4 last:border-0">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="rounded-md bg-surface-bg p-2 text-text-secondary">{icon}</div>
        <div>
          <p className="text-sm font-medium text-text-primary">{label}</p>
          {isVerified ? (
            <p className="flex items-center gap-1 text-xs text-success">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified
            </p>
          ) : (
            <p className="text-xs text-text-secondary">Not verified</p>
          )}
        </div>
      </div>

      {!isVerified && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {codeSent && (
            <Input
              placeholder="Enter code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-32"
            />
          )}
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={codeSent ? handleConfirm : handleRequest}
            disabled={isRequesting || isConfirming}
          >
            {codeSent ? "Confirm" : "Send code"}
          </Button>
          {codeSent && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleRequest}
              disabled={isRequesting || isConfirming || cooldown.isCoolingDown}
            >
              {cooldown.isCoolingDown
                ? `Resend code (${cooldown.secondsLeft}s)`
                : "Resend code"}
            </Button>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-error sm:ml-auto">
          {error}
        </p>
      )}
    </div>
    {!isVerified && (
      <div className="mt-3">
        <DevCodeBanner code={devCode} onDismiss={() => setDevCode(undefined)} />
      </div>
    )}
    </div>
  );
}

export default function SettingsPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  const { data: user, isLoading: userLoading } = useDashboardUser();
  const updateProfile = useUpdateProfile();
  const { data: visibility, isLoading: visibilityLoading } = useVisibilitySettings();
  const updateVisibility = useUpdateVisibilitySettings();

  const requestEmail = useRequestEmailVerification();
  const confirmEmail = useConfirmEmailVerification();
  const requestPhone = useRequestPhoneVerification();
  const confirmPhone = useConfirmPhoneVerification();

  const [formValues, setFormValues] = useState({
    country: "",
    state: "",
    city: "",
    timezone: "",
    preferredLanguage: "",
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // Sync form once user data loads
  if (user && formValues.country === "" && user.country) {
    setFormValues({
      country: user.country ?? "",
      state: user.state ?? "",
      city: user.city ?? "",
      timezone: user.timezone ?? "",
      preferredLanguage: user.preferredLanguage ?? "",
    });
  }

  async function handleSaveProfile() {
    setProfileSaved(false);
    try {
      await updateProfile.mutateAsync(formValues);
      setProfileSaved(true);
    } catch {
      // error surfaced via mutation state below if needed
    }
  }

  function handleVisibilityChange(
    field: keyof typeof VISIBILITY_OPTIONS extends never ? never : string,
    value: VisibilityLevel
  ) {
    updateVisibility.mutate({ [field]: value });
  }

  return (
    <div className="mx-auto mt-6 mb-10 max-w-3xl">
      <button
        onClick={() => router.push(`/${role}/dashboard`)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-lg bg-primary/10 p-3">
          <SettingsIcon className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
      </div>

      {/* Verification */}
      <div className="mb-6 rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-2 text-lg font-semibold text-text-primary">
          Account verification
        </h2>
        <p className="mb-4 text-sm text-text-secondary">
          Required for bookings, proposals, deposits, withdrawals, and
          transfers.
        </p>

        {userLoading ? (
          <div className="flex justify-center py-4">
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-border border-t-primary" />
          </div>
        ) : (
          <div>
            <VerificationRow
              label="Email address"
              icon={<Mail className="h-4 w-4" />}
              isVerified={!!user?.emailVerifiedAt}
              onRequest={() => requestEmail.mutateAsync()}
              onConfirm={(code) => confirmEmail.mutateAsync(code)}
              isRequesting={requestEmail.isPending}
              isConfirming={confirmEmail.isPending}
            />
            <VerificationRow
              label="Phone number"
              icon={<Phone className="h-4 w-4" />}
              isVerified={!!user?.phoneVerifiedAt}
              onRequest={() => requestPhone.mutateAsync()}
              onConfirm={(code) => confirmPhone.mutateAsync(code)}
              isRequesting={requestPhone.isPending}
              isConfirming={confirmPhone.isPending}
            />
          </div>
        )}
      </div>

      {/* Account details */}
      <div className="mb-6 rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Account details
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="country">Country</Label>
            <Input
              id="country"
              value={formValues.country}
              onChange={(e) =>
                setFormValues((v) => ({ ...v, country: e.target.value }))
              }
            />
          </div>
          <div>
            <Label htmlFor="state">State</Label>
            <Input
              id="state"
              value={formValues.state}
              onChange={(e) =>
                setFormValues((v) => ({ ...v, state: e.target.value }))
              }
            />
          </div>
          <div>
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={formValues.city}
              onChange={(e) =>
                setFormValues((v) => ({ ...v, city: e.target.value }))
              }
            />
          </div>
          <div>
            <Label htmlFor="timezone">Timezone</Label>
            <Select
              id="timezone"
              value={formValues.timezone}
              onChange={(e) =>
                setFormValues((v) => ({ ...v, timezone: e.target.value }))
              }
            >
              <option value="">Select</option>
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="preferredLanguage">Preferred language</Label>
            <Select
              id="preferredLanguage"
              value={formValues.preferredLanguage}
              onChange={(e) =>
                setFormValues((v) => ({ ...v, preferredLanguage: e.target.value }))
              }
            >
              <option value="">Select</option>
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Button type="button" onClick={handleSaveProfile} disabled={updateProfile.isPending}>
            Save details
          </Button>
          {profileSaved && (
            <span className="text-xs text-success">Saved!</span>
          )}
          {updateProfile.isError && (
            <span className="text-xs text-error">
              {getApiErrorMessage(updateProfile.error)}
            </span>
          )}
        </div>
      </div>

      {/* Privacy visibility */}
      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Privacy
        </h2>

        {visibilityLoading ? (
          <div className="flex justify-center py-4">
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-border border-t-primary" />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["profileVisibility", "Profile"],
                ["portfolioVisibility", "Portfolio"],
                ["contactInfoVisibility", "Contact info"],
                ["calendarVisibility", "Calendar"],
                ["reviewsVisibility", "Reviews"],
                ["onlineStatusVisibility", "Online status"],
              ] as const
            ).map(([field, label]) => (
              <div key={field}>
                <Label htmlFor={field}>{label}</Label>
                <Select
                  id={field}
                  value={visibility?.[field] ?? ""}
                  onChange={(e) =>
                    handleVisibilityChange(field, e.target.value as VisibilityLevel)
                  }
                >
                  {VISIBILITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
