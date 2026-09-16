"use client";

export const dynamic = "force-static";
export const dynamicParams = false;

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, User } from "lucide-react";
import { useTutorProfileFull, useUpdateTutorProfileFull } from "@/hooks/useTutorProfileSettings";
import { useLearnerProfile, useUpdateLearnerProfile } from "@/hooks/useLearnerProfileSettings";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CURRENCIES } from "@/lib/listing-options";
import { Select } from "@/components/ui/select";
import type { TutorProfileFull } from "@/types/tutor-profile";
import type { LearnerProfileFull } from "@/types/learner-profile";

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
      ) : (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <p className="text-sm text-text-secondary">
            The employer profile editor isn&apos;t built yet, only tutor and
            learner profile forms are ready right now.
          </p>
        </div>
      )}
    </div>
  );
}