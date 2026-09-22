"use client";

export const dynamic = "force-static";
export const dynamicParams = false;

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, User, AlertCircle, CheckCircle2, Save } from "lucide-react";

// ============================================================================
// TUTOR IMPORTS (Existing)
// ============================================================================
import { useTutorProfileFull, useUpdateTutorProfileFull } from "@/hooks/useTutorProfileSettings";
import type { TutorProfileFull } from "@/types/tutor-profile";

// ============================================================================
// LEARNER IMPORTS (Existing)
// ============================================================================
import { useLearnerProfile, useUpdateLearnerProfile } from "@/hooks/useLearnerProfileSettings";
import type { LearnerProfileFull } from "@/types/learner-profile";

// ============================================================================
// EMPLOYER IMPORTS (New)
// ============================================================================
import { useEmployerProfile, useUpdateEmployerProfile } from "@/hooks/useEmployerProfileSettings";
import type { EmployerProfileFull } from "@/types/employer-profile";

// ============================================================================
// SHARED IMPORTS
// ============================================================================
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CURRENCIES } from "@/lib/listing-options";
import { Select } from "@/components/ui/select";

// ============================================================================
// TUTOR PROFILE FORM (Existing)
// ============================================================================

function TutorProfileForm({ profile }: { profile: TutorProfileFull }) {
  const updateProfile = useUpdateTutorProfileFull();

  const [headline, setHeadline] = useState(profile.headline ?? "");
  const [yearsExperience, setYearsExperience] = useState(
    String(profile.yearsExperience ?? "")
  );
  const [expertiseAreas, setExpertiseAreas] = useState(
    (profile.expertiseAreas ?? []).join(", ")
  );
  const [industriesServed, setIndustriesServed] = useState(
    (profile.industriesServed ?? []).join(", ")
  );
  const [currency, setCurrency] = useState(profile.pricing?.currency ?? "USD");
  const [hourlyRate, setHourlyRate] = useState(profile.pricing?.hourlyRate ?? "");
  const [fixedPackageRate, setFixedPackageRate] = useState(
    profile.pricing?.fixedPackageRate ?? ""
  );
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    setError(null);
    setSaved(false);
    try {
      await updateProfile.mutateAsync({
        headline,
        yearsExperience: Number(yearsExperience) || 0,
        expertiseAreas: expertiseAreas
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        industriesServed: industriesServed
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        pricing: {
          currency,
          hourlyRate: hourlyRate || undefined,
          fixedPackageRate: fixedPackageRate || undefined,
        },
      });
      setSaved(true);
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Professional info
        </h2>

        <div className="space-y-4">
          <div>
            <Label htmlFor="headline">Headline</Label>
            <Input
              id="headline"
              placeholder="e.g. Full-stack developer & math tutor"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="yearsExperience">Years of experience</Label>
            <Input
              id="yearsExperience"
              type="number"
              min="0"
              value={yearsExperience}
              onChange={(e) => setYearsExperience(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="expertiseAreas">
              Expertise areas (comma-separated)
            </Label>
            <Input
              id="expertiseAreas"
              placeholder="e.g. Python, Algebra, Public Speaking"
              value={expertiseAreas}
              onChange={(e) => setExpertiseAreas(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="industriesServed">
              Industries served (comma-separated)
            </Label>
            <Input
              id="industriesServed"
              placeholder="e.g. Fintech, Healthcare, Education"
              value={industriesServed}
              onChange={(e) => setIndustriesServed(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Pricing
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="currency">Currency</Label>
            <Select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="hourlyRate">Hourly rate</Label>
            <Input
              id="hourlyRate"
              type="number"
              step="0.01"
              placeholder="25.00"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="fixedPackageRate">Fixed package rate</Label>
            <Input
              id="fixedPackageRate"
              type="number"
              step="0.01"
              placeholder="400.00"
              value={fixedPackageRate}
              onChange={(e) => setFixedPackageRate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="button" onClick={handleSave} disabled={updateProfile.isPending}>
          Save profile
        </Button>
        {saved && <span className="text-xs text-success">Saved!</span>}
        {error && <span className="text-xs text-error">{error}</span>}
      </div>

      <p className="text-xs text-text-secondary">
        Education, certifications, work experience, and portfolio items are
        managed separately and aren&apos;t covered by this form yet.
      </p>
    </div>
  );
}

function TutorProfileFormContainer() {
  const { data: profile, isLoading } = useTutorProfileFull();

  if (isLoading || !profile) {
    return (
      <div className="flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  return <TutorProfileForm profile={profile} key={profile.id} />;
}

// ============================================================================
// LEARNER PROFILE FORM (Existing)
// ============================================================================

function LearnerProfileForm({ profile }: { profile: LearnerProfileFull }) {
  const updateProfile = useUpdateLearnerProfile();

  const [learningInterests, setLearningInterests] = useState(
    (profile.learningInterests ?? []).join(", ")
  );
  const [learningGoals, setLearningGoals] = useState(profile.learningGoals ?? "");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    setError(null);
    setSaved(false);
    try {
      await updateProfile.mutateAsync({
        learningInterests: learningInterests
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        learningGoals,
      });
      setSaved(true);
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Learning preferences
        </h2>

        <div className="space-y-4">
          <div>
            <Label htmlFor="learningInterests">
              Learning interests (comma-separated)
            </Label>
            <Input
              id="learningInterests"
              placeholder="e.g. Data Science, Public Speaking"
              value={learningInterests}
              onChange={(e) => setLearningInterests(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="learningGoals">Learning goals</Label>
            <textarea
              id="learningGoals"
              rows={4}
              placeholder="e.g. Become job-ready as a backend developer within 6 months"
              value={learningGoals}
              onChange={(e) => setLearningGoals(e.target.value)}
              className="w-full rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus-visible:border-primary"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="button" onClick={handleSave} disabled={updateProfile.isPending}>
          Save profile
        </Button>
        {saved && <span className="text-xs text-success">Saved!</span>}
        {error && <span className="text-xs text-error">{error}</span>}
      </div>
    </div>
  );
}

function LearnerProfileFormContainer() {
  const { data: profile, isLoading } = useLearnerProfile();

  if (isLoading || !profile) {
    return (
      <div className="flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  return <LearnerProfileForm profile={profile} key={profile.id} />;
}

// ============================================================================
// EMPLOYER PROFILE FORM (New)
// ============================================================================

interface EmployerProfileFormProps {
  profile: EmployerProfileFull;
  isLoading: boolean;
  onSave: (data: EmployerProfileFull) => void;
}

function EmployerProfileForm({ profile, isLoading, onSave }: EmployerProfileFormProps) {
  const [formData, setFormData] = useState({
    companyName: profile.companyName || "",
    industry: profile.industry || "",
    companySize: profile.companySize || "",
    website: profile.website || "",
    description: profile.description || "",
    location: profile.location || "",
    hiringInterests: (profile.hiringInterests || []).join(", "),
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateForm() {
    const newErrors: Record<string, string> = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    if (!formData.industry.trim()) {
      newErrors.industry = "Industry is required";
    }

    if (formData.website && !isValidUrl(formData.website)) {
      newErrors.website = "Please enter a valid URL";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function isValidUrl(url: string) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  async function handleSave() {
    if (!validateForm()) return;

    const hiringInterestsArray = formData.hiringInterests
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    onSave({
      ...profile,
      companyName: formData.companyName,
      industry: formData.industry,
      companySize: formData.companySize,
      website: formData.website,
      description: formData.description,
      location: formData.location,
      hiringInterests: hiringInterestsArray,
    });
  }

  return (
    <div className="space-y-6">
      {/* Company Name */}
      <div>
        <Label htmlFor="companyName">Company Name *</Label>
        <Input
          id="companyName"
          type="text"
          value={formData.companyName}
          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          placeholder="Your company name"
          disabled={isLoading}
          className={errors.companyName ? "border-error" : ""}
        />
        {errors.companyName && (
          <p className="mt-1 text-xs text-error">{errors.companyName}</p>
        )}
      </div>

      {/* Industry */}
      <div>
        <Label htmlFor="industry">Industry *</Label>
        <Input
          id="industry"
          type="text"
          value={formData.industry}
          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
          placeholder="e.g., Technology, Finance, Healthcare"
          disabled={isLoading}
          className={errors.industry ? "border-error" : ""}
        />
        {errors.industry && (
          <p className="mt-1 text-xs text-error">{errors.industry}</p>
        )}
      </div>

      {/* Company Size */}
      <div>
        <Label htmlFor="companySize">Company Size</Label>
        <Select
          id="companySize"
          value={formData.companySize}
          onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
          disabled={isLoading}
        >
          <option value="">Select company size</option>
          <option value="1-10">1-10 employees</option>
          <option value="11-50">11-50 employees</option>
          <option value="51-200">51-200 employees</option>
          <option value="201-500">201-500 employees</option>
          <option value="501-1000">501-1000 employees</option>
          <option value="1000+">1000+ employees</option>
        </Select>
      </div>

      {/* Website */}
      <div>
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          type="url"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
          placeholder="https://www.company.com"
          disabled={isLoading}
          className={errors.website ? "border-error" : ""}
        />
        {errors.website && (
          <p className="mt-1 text-xs text-error">{errors.website}</p>
        )}
      </div>

      {/* Location */}
      <div>
        <Label htmlFor="location">Headquarters Location</Label>
        <Input
          id="location"
          type="text"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="City, Country"
          disabled={isLoading}
        />
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description">Company Description</Label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Tell us about your company, what you do, and your mission..."
          rows={5}
          disabled={isLoading}
          className="w-full rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus-visible:border-primary"
        />
        <p className="mt-1 text-xs text-text-secondary">
          {formData.description.length}/500 characters
        </p>
      </div>

      {/* Hiring Interests */}
      <div>
        <Label htmlFor="hiringInterests">Hiring Interests</Label>
        <textarea
          id="hiringInterests"
          value={formData.hiringInterests}
          onChange={(e) => setFormData({ ...formData, hiringInterests: e.target.value })}
          placeholder="e.g., Frontend Developer, Data Scientist, UI Designer (comma-separated)"
          rows={3}
          disabled={isLoading}
          className="w-full rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus-visible:border-primary"
        />
        <p className="mt-1 text-xs text-text-secondary">
          Enter roles/skills you&apos;re hiring for, separated by commas
        </p>
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-3">
        <Button type="button" onClick={handleSave} disabled={isLoading}>
          Save profile
        </Button>
        {isLoading && <span className="text-xs text-text-secondary">Saving...</span>}
      </div>
    </div>
  );
}

function EmployerProfileFormContainer() {
  const { data: profile, isLoading } = useEmployerProfile();
  const updateProfile = useUpdateEmployerProfile();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (isLoading || !profile) {
    return (
      <div className="flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  async function handleSave(updatedProfile: EmployerProfileFull) {
    try {
      setSuccessMessage(null);
      await updateProfile.mutateAsync({
        companyName: updatedProfile.companyName,
        industry: updatedProfile.industry,
        companySize: updatedProfile.companySize,
        website: updatedProfile.website,
        description: updatedProfile.description,
        location: updatedProfile.location,
        hiringInterests: updatedProfile.hiringInterests,
      });

      setSuccessMessage("✅ Profile updated successfully!");
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  }

  return (
    <div className="space-y-4">
      {successMessage && (
        <div className="rounded-lg border border-success/20 bg-success/10 p-4 flex gap-3">
          <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
          <p className="text-sm font-medium text-success">{successMessage}</p>
        </div>
      )}

      {updateProfile.error && (
        <div className="rounded-lg border border-error/20 bg-error/10 p-4 flex gap-3">
          <AlertCircle className="h-5 w-5 text-error shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-error">Failed to update profile</p>
            <p className="text-xs text-error/80 mt-1">
              {getApiErrorMessage(updateProfile.error)}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-lg border border-border bg-surface-card p-6">
        <div className="mb-6 flex items-center gap-2">
          <div
            className={`h-3 w-3 rounded-full ${
              profile.verificationStatus === "verified"
                ? "bg-success"
                : profile.verificationStatus === "pending"
                ? "bg-warning"
                : "bg-error"
            }`}
          />
          <span className="text-xs font-medium text-text-secondary capitalize">
            {profile.verificationStatus === "verified"
              ? "✅ Verified"
              : profile.verificationStatus === "pending"
              ? "⏳ Pending Verification"
              : "Not Verified"}
          </span>
        </div>

        <EmployerProfileForm
          profile={profile}
          isLoading={updateProfile.isPending}
          onSave={handleSave}
        />
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PROFILE PAGE (Updated to handle all 3 roles)
// ============================================================================

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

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
          <User className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary">Profile</h1>
      </div>

      {role === "tutor" ? (
        <TutorProfileFormContainer />
      ) : role === "learner" ? (
        <LearnerProfileFormContainer />
      ) : role === "employer" ? (
        <EmployerProfileFormContainer />
      ) : (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <p className="text-sm text-text-secondary">
            Unknown role: {role}. Expected: tutor, learner, or employer.
          </p>
        </div>
      )}
    </div>
  );
}
