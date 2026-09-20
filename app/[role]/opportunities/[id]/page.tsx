"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Briefcase, MapPin, Clock, DollarSign, Users, X, CheckCircle2, Circle } from "lucide-react";
import {
  useOpportunity,
  useSubmitProposal,
  useRequestEmailVerification,
  useConfirmEmailVerification,
  useRequestPhoneVerification,
  useConfirmPhoneVerification,
} from "@/hooks/useOpportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import type { Opportunity, OpportunityStatus, OpportunityType } from "@/types/opportunity";

function StatusBadge({ status }: { status: OpportunityStatus }) {
  const styles: Record<OpportunityStatus, string> = {
    draft: "bg-text-secondary/10 text-text-secondary",
    open: "bg-success/10 text-success",
    closed: "bg-border text-text-secondary",
    filled: "bg-primary/10 text-primary",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}

function TypeBadge({ type }: { type: OpportunityType }) {
  const displayName = type.replace(/_/g, " ");
  return (
    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary capitalize">
      {displayName}
    </span>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value?: string | number | null }) {
  if (!value) return null;

  return (
    <div className="flex items-start gap-3 border-b border-border py-4 last:border-0">
      <Icon className="h-5 w-5 shrink-0 text-primary mt-0.5" />
      <div className="flex-1">
        <p className="text-xs font-medium text-text-secondary uppercase tracking-wide">
          {label}
        </p>
        <p className="mt-1 text-sm text-text-primary">{value}</p>
      </div>
    </div>
  );
}

function SkillTag({ skill }: { skill: string }) {
  return (
    <span className="inline-block rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
      {skill}
    </span>
  );
}

// ============================================================================
// COMBINED VERIFICATION MODAL (Email + Phone)
// ============================================================================

type VerificationStep = "email" | "phone";
type VerificationState = "idle" | "requesting" | "confirming";

interface CombinedVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerificationComplete: () => Promise<void>;
}

function CombinedVerificationModal({
  isOpen,
  onClose,
  onVerificationComplete,
}: CombinedVerificationModalProps) {
  const [currentStep, setCurrentStep] = useState<VerificationStep>("email");
  const [emailCode, setEmailCode] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);

  const requestEmailMutation = useRequestEmailVerification();
  const confirmEmailMutation = useConfirmEmailVerification();
  const requestPhoneMutation = useRequestPhoneVerification();
  const confirmPhoneMutation = useConfirmPhoneVerification();

  if (!isOpen) return null;

  async function handleRequestEmailCode() {
    try {
      console.log("📧 Requesting email verification code...");
      const response = await requestEmailMutation.mutateAsync();
      const code = response.data?.code;
      console.log("✅ Email code received:", code);

      if (code) {
        setEmailCode(code);
        console.log("📋 Email code auto-filled, ready to confirm");
      }
    } catch (err) {
      console.error("❌ Error requesting email code:", err);
    }
  }

  async function handleConfirmEmailCode() {
    try {
      console.log("🔐 Confirming email code:", emailCode);
      await confirmEmailMutation.mutateAsync({ code: emailCode });
      console.log("✅ Email verified!");
      setEmailVerified(true);
      setCurrentStep("phone");
    } catch (err) {
      console.error("❌ Error confirming email code:", err);
    }
  }

  async function handleRequestPhoneCode() {
    try {
      console.log("📱 Requesting phone verification code...");
      const response = await requestPhoneMutation.mutateAsync();
      const code = response.data?.code;
      console.log("✅ Phone code received:", code);

      if (code) {
        setPhoneCode(code);
        console.log("📋 Phone code auto-filled, ready to confirm");
      }
    } catch (err) {
      console.error("❌ Error requesting phone code:", err);
    }
  }

  async function handleConfirmPhoneCode() {
    try {
      console.log("🔐 Confirming phone code:", phoneCode);
      await confirmPhoneMutation.mutateAsync({ code: phoneCode });
      console.log("✅ Phone verified!");
      setPhoneVerified(true);

      // Both verified, now submit proposal
      console.log("🎯 Both email and phone verified, submitting proposal...");
      await onVerificationComplete();

      // Close modal on success
      setTimeout(() => {
        onClose();
      }, 1000);
    } catch (err) {
      console.error("❌ Error confirming phone code:", err);
    }
  }

  const isEmailStep = currentStep === "email";
  const isPhoneStep = currentStep === "phone";
  const isEmailRequesting = requestEmailMutation.isPending;
  const isEmailConfirming = confirmEmailMutation.isPending;
  const isPhoneRequesting = requestPhoneMutation.isPending;
  const isPhoneConfirming = confirmPhoneMutation.isPending;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-surface-card p-6 shadow-xl mx-4">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-text-primary">Verify Your Account</h2>
            <p className="mt-1 text-sm text-text-secondary">Email and phone verification required</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-2 hover:bg-surface-bg transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="mb-6 flex gap-4">
          {/* Email Step */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {emailVerified ? (
                <CheckCircle2 className="h-5 w-5 text-success" />
              ) : (
                <Circle className={`h-5 w-5 ${isEmailStep ? "text-primary" : "text-border"}`} />
              )}
              <span
                className={`text-sm font-medium ${
                  emailVerified ? "text-success" : isEmailStep ? "text-primary" : "text-text-secondary"
                }`}
              >
                Email
              </span>
            </div>
            {emailVerified && <p className="text-xs text-success ml-7">Verified</p>}
          </div>

          {/* Phone Step */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {phoneVerified ? (
                <CheckCircle2 className="h-5 w-5 text-success" />
              ) : (
                <Circle className={`h-5 w-5 ${isPhoneStep ? "text-primary" : "text-border"}`} />
              )}
              <span
                className={`text-sm font-medium ${
                  phoneVerified ? "text-success" : isPhoneStep ? "text-primary" : "text-text-secondary"
                }`}
              >
                Phone
              </span>
            </div>
            {phoneVerified && <p className="text-xs text-success ml-7">Verified</p>}
          </div>
        </div>

        {/* Email Verification Step */}
        {isEmailStep && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email Verification Code *
              </label>
              <input
                type="text"
                value={emailCode}
                onChange={(e) => setEmailCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="000000"
                maxLength={6}
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary text-center tracking-widest font-mono"
              />
            </div>

            {confirmEmailMutation.error && (
              <div className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">
                {getApiErrorMessage(confirmEmailMutation.error)}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleRequestEmailCode}
                disabled={isEmailRequesting || emailVerified}
                className="flex-1 rounded-md bg-success px-4 py-2 text-sm font-medium text-white hover:bg-success-dark disabled:opacity-50 transition-colors"
              >
                {isEmailRequesting ? "Requesting..." : "📧 Get Code"}
              </button>

              {emailCode.length === 6 && (
                <button
                  onClick={handleConfirmEmailCode}
                  disabled={isEmailConfirming}
                  className="flex-1 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-50 transition-colors"
                >
                  {isEmailConfirming ? "Verifying..." : "✅ Confirm"}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Phone Verification Step */}
        {isPhoneStep && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Phone Verification Code *
              </label>
              <input
                type="text"
                value={phoneCode}
                onChange={(e) => setPhoneCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="000000"
                maxLength={6}
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary text-center tracking-widest font-mono"
              />
            </div>

            {confirmPhoneMutation.error && (
              <div className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">
                {getApiErrorMessage(confirmPhoneMutation.error)}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setCurrentStep("email")}
                disabled={isPhoneRequesting || isPhoneConfirming}
                className="flex-1 rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-bg transition-colors disabled:opacity-50"
              >
                ← Back
              </button>

              <button
                onClick={handleRequestPhoneCode}
                disabled={isPhoneRequesting || phoneVerified}
                className="flex-1 rounded-md bg-success px-4 py-2 text-sm font-medium text-white hover:bg-success-dark disabled:opacity-50 transition-colors"
              >
                {isPhoneRequesting ? "Requesting..." : "📱 Get Code"}
              </button>

              {phoneCode.length === 6 && (
                <button
                  onClick={handleConfirmPhoneCode}
                  disabled={isPhoneConfirming}
                  className="flex-1 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-50 transition-colors"
                >
                  {isPhoneConfirming ? "Verifying..." : "✅ Verify"}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Close Button */}
        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PROPOSAL FORM MODAL
// ============================================================================

interface ProposalFormModalProps {
  isOpen: boolean;
  opportunityId: string;
  opportunityTitle: string;
  onClose: () => void;
}

function ProposalFormModal({ isOpen, opportunityId, opportunityTitle, onClose }: ProposalFormModalProps) {
  const submitProposal = useSubmitProposal(opportunityId);
  const [formData, setFormData] = useState({
    coverLetter: "",
    technicalApproach: "",
    timeline: "",
    budget: "",
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showVerification, setShowVerification] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccessMessage(null);

    console.log("🖱️ Submit button clicked");
    console.log("📝 Form submitted with data:", {
      coverLetter: formData.coverLetter?.substring(0, 50) + "...",
      technicalApproach: formData.technicalApproach?.substring(0, 50) + "...",
      timeline: formData.timeline,
      budget: formData.budget,
    });

    console.log("🔐 Showing verification modal for email + phone verification");
    setShowVerification(true);
  }

  async function handleVerificationComplete() {
    try {
      console.log("📤 Submitting proposal after verification...");
      await submitProposal.mutateAsync({
        coverLetter: formData.coverLetter,
        technicalApproach: formData.technicalApproach,
        timeline: formData.timeline,
        budget: formData.budget,
      });

      setSuccessMessage("✅ Proposal submitted successfully!");
      setFormData({
        coverLetter: "",
        technicalApproach: "",
        timeline: "",
        budget: "",
      });

      setTimeout(() => {
        onClose();
        setSuccessMessage(null);
      }, 2000);
    } catch (err) {
      console.error("❌ Error submitting proposal:", err);
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="w-full max-w-2xl rounded-lg bg-surface-card p-6 shadow-xl mx-4">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-text-primary">Submit Proposal</h2>
              <p className="mt-1 text-sm text-text-secondary">{opportunityTitle}</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-md p-2 hover:bg-surface-bg transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Cover Letter */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Cover Letter *
              </label>
              <textarea
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                placeholder="Tell them why you're interested and what you can bring to this opportunity..."
                required
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                rows={4}
              />
            </div>

            {/* Technical Approach */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Technical Approach *
              </label>
              <textarea
                value={formData.technicalApproach}
                onChange={(e) => setFormData({ ...formData, technicalApproach: e.target.value })}
                placeholder="Explain your approach and methodology..."
                required
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                rows={4}
              />
            </div>

            {/* Timeline */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Timeline *
              </label>
              <input
                type="text"
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                placeholder="e.g., 2 weeks, 4 months"
                required
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Budget *
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="Your proposed budget"
                required
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="rounded-md bg-success/10 px-4 py-3 text-sm text-success">
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {submitProposal.error && (
              <div className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">
                {getApiErrorMessage(submitProposal.error)}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 justify-end pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={submitProposal.isPending}
                className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-bg disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitProposal.isPending}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-50 transition-colors"
              >
                {submitProposal.isPending ? "Submitting..." : "Submit Proposal"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Verification Modal */}
      <CombinedVerificationModal
        isOpen={showVerification}
        onClose={() => setShowVerification(false)}
        onVerificationComplete={handleVerificationComplete}
      />
    </>
  );
}

// ============================================================================
// OPPORTUNITY DETAILS CONTENT
// ============================================================================

function OpportunityDetailsContent({ opportunity }: { opportunity: Opportunity }) {
  const params = useParams();
  const role = params.role as string;
  const isTutor = role === "tutor";
  const [showApplyModal, setShowApplyModal] = useState(false);

  const budgetRange = opportunity.budgetMin && opportunity.budgetMax
    ? `${opportunity.currency} ${opportunity.budgetMin} - ${opportunity.budgetMax}`
    : opportunity.budgetMin
    ? `${opportunity.currency} ${opportunity.budgetMin}+`
    : null;

  const deadline = opportunity.deadline
    ? new Date(opportunity.deadline).toLocaleDateString()
    : null;

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">{opportunity.title}</h1>
        <div className="mt-3 flex items-center gap-2">
          <TypeBadge type={opportunity.type} />
          <StatusBadge status={opportunity.status} />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Overview Card */}
          <div className="rounded-lg border border-border bg-surface-card p-6">
            <h2 className="mb-4 text-lg font-semibold text-text-primary">Overview</h2>
            <div className="space-y-0">
              {budgetRange && (
                <DetailRow icon={DollarSign} label="Budget" value={budgetRange} />
              )}
              {opportunity.location && (
                <DetailRow icon={MapPin} label="Location" value={opportunity.location} />
              )}
              <DetailRow icon={Briefcase} label="Type" value={opportunity.type.replace(/_/g, " ")} />
              {opportunity.timeline && (
                <DetailRow icon={Clock} label="Timeline" value={opportunity.timeline} />
              )}
              {deadline && (
                <DetailRow icon={Clock} label="Deadline" value={deadline} />
              )}
              <DetailRow
                icon={Users}
                label="Experts Needed"
                value={opportunity.numberOfExpertsNeeded}
              />
            </div>
          </div>

          {/* Description */}
          {opportunity.description && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Description</h2>
              <p className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">
                {opportunity.description}
              </p>
            </div>
          )}

          {/* Objectives */}
          {opportunity.objectives && opportunity.objectives.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Objectives</h2>
              <p className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">
                {opportunity.objectives}
              </p>
            </div>
          )}

          {/* Required Skills */}
          {opportunity.requiredSkills && opportunity.requiredSkills.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {opportunity.requiredSkills.map((skill, idx) => (
                  <SkillTag key={idx} skill={skill} />
                ))}
              </div>
            </div>
          )}

          {/* Requirements */}
          {(opportunity.experienceRequirement ||
            opportunity.educationRequirement ||
            opportunity.languageRequirements) && (
            <div className="rounded-lg border border-border bg-surface-card p-6">
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Requirements</h2>
              <div className="space-y-0">
                {opportunity.experienceRequirement && (
                  <DetailRow
                    icon={Briefcase}
                    label="Experience"
                    value={opportunity.experienceRequirement}
                  />
                )}
                {opportunity.educationRequirement && (
                  <DetailRow
                    icon={Briefcase}
                    label="Education"
                    value={opportunity.educationRequirement}
                  />
                )}
                {opportunity.languageRequirements && opportunity.languageRequirements.length > 0 && (
                  <DetailRow
                    icon={Users}
                    label="Languages"
                    value={opportunity.languageRequirements.join(", ")}
                  />
                )}
              </div>
            </div>
          )}

          {/* Additional Details */}
          {(opportunity.industry || opportunity.ipOwnershipOption || opportunity.evaluationCriteria) && (
            <div className="rounded-lg border border-border bg-surface-card p-6">
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Additional Details</h2>
              <div className="space-y-0">
                {opportunity.industry && (
                  <DetailRow icon={Briefcase} label="Industry" value={opportunity.industry} />
                )}
                {opportunity.ipOwnershipOption && (
                  <DetailRow
                    icon={Briefcase}
                    label="IP Ownership"
                    value={opportunity.ipOwnershipOption.replace(/_/g, " ")}
                  />
                )}
                {opportunity.evaluationCriteria && (
                  <DetailRow
                    icon={Briefcase}
                    label="Evaluation Criteria"
                    value={opportunity.evaluationCriteria}
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Employer Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 rounded-lg border border-border bg-surface-card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">About the Employer</h3>

            {/* Employer Avatar */}
            {opportunity.employerUser?.photoUrl && (
              <img
                src={opportunity.employerUser.photoUrl}
                alt={opportunity.employerUser.displayName}
                className="h-16 w-16 rounded-full mb-4"
              />
            )}

            {/* Employer Name */}
            <p className="font-medium text-text-primary mb-1">
              {opportunity.employerUser?.displayName}
            </p>

            {/* Posted Date */}
            <p className="text-xs text-text-secondary mb-4">
              Posted {new Date(opportunity.createdAt).toLocaleDateString()}
            </p>

            {/* Experts Needed */}
            <div className="mb-6 rounded-md bg-primary/10 px-3 py-2">
              <p className="text-xs font-medium text-primary uppercase">
                {opportunity.numberOfExpertsNeeded} Expert{opportunity.numberOfExpertsNeeded > 1 ? "s" : ""} Needed
              </p>
            </div>

            {/* Status */}
            <div className="mb-6">
              <p className="text-xs font-medium text-text-secondary uppercase mb-2">Status</p>
              <StatusBadge status={opportunity.status} />
            </div>

            {/* Apply Button (Tutor only) */}
            {isTutor && opportunity.status === "open" && (
              <button
                onClick={() => setShowApplyModal(true)}
                className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
              >
                Apply Now
              </button>
            )}

            {isTutor && opportunity.status !== "open" && (
              <div className="rounded-md bg-text-secondary/10 px-3 py-2 text-center">
                <p className="text-xs text-text-secondary">
                  This opportunity is {opportunity.status}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <ProposalFormModal
        isOpen={showApplyModal}
        opportunityId={opportunity.id}
        opportunityTitle={opportunity.title}
        onClose={() => setShowApplyModal(false)}
      />
    </>
  );
}

// ============================================================================
// PAGE COMPONENT
// ============================================================================

export default function OpportunityDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const opportunityId = params.id as string;

  const { data: opportunity, isLoading, error } = useOpportunity(opportunityId);

  return (
    <div className="mx-auto mt-6 mb-10 max-w-5xl px-4">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      {isLoading && (
        <div className="flex items-center justify-center py-24">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      )}

      {error || !opportunity ? (
        <div className="mx-auto mt-6 mb-10 max-w-3xl py-12 text-center">
          <Briefcase className="mx-auto h-12 w-12 text-text-secondary mb-4" />
          <p className="text-sm text-error">
            Couldn&apos;t load this opportunity. Please try again.
          </p>
          <button
            onClick={() => router.back()}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </div>
      ) : (
        <OpportunityDetailsContent opportunity={opportunity} />
      )}
    </div>
  );
}
