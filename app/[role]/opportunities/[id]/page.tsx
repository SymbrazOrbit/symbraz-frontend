"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Trash2, Plus } from "lucide-react";
import { useDashboardUser } from "@/hooks/useDashboardUser";
import { useOpportunity, useSubmitProposal, useProposalsForOpportunity } from "@/hooks/useOpportunities";
import {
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
import type { CreateProposalPayload, ProposedMilestone } from "@/types/opportunity";

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    draft: "bg-gray-200 text-gray-700",
    open: "bg-success/20 text-success",
    closed: "bg-error/20 text-error",
    filled: "bg-warning/20 text-warning",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${colors[status] || "bg-gray-200 text-gray-700"}`}>
      {status.charAt(0).toUpperCase() + status.slice(1).replace("_", " ")}
    </span>
  );
}

function TypeBadge({ type }: { type: string }) {
  const colors: Record<string, string> = {
    "full_time": "bg-primary/20 text-primary",
    "part_time": "bg-primary/20 text-primary",
    contract: "bg-accent/20 text-accent",
    freelance: "bg-accent/20 text-accent",
    consulting: "bg-warning/20 text-warning",
    mentorship: "bg-success/20 text-success",
  };

  const displayType = type.replace("_", " ");
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${colors[type] || "bg-gray-200 text-gray-700"}`}>
      {displayType.charAt(0).toUpperCase() + displayType.slice(1)}
    </span>
  );
}

function DetailRow({ label, value }: { label: string; value: string | React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-border py-3 last:border-0 sm:flex-row sm:justify-between">
      <span className="text-sm font-medium text-text-secondary">{label}</span>
      <span className="text-sm text-text-primary">{value}</span>
    </div>
  );
}

function SkillTag({ skill }: { skill: string }) {
  return (
    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
      {skill}
    </span>
  );
}

// ============================================================================
// VERIFICATION MODAL
// ============================================================================

interface CombinedVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerificationComplete: () => void;
}

function CombinedVerificationModal({
  isOpen,
  onClose,
  onVerificationComplete,
}: CombinedVerificationModalProps) {
  const { data: user } = useDashboardUser();
  const requestEmailVerif = useRequestEmailVerification();
  const confirmEmailVerif = useConfirmEmailVerification();
  const requestPhoneVerif = useRequestPhoneVerification();
  const confirmPhoneVerif = useConfirmPhoneVerification();

  const [emailCode, setEmailCode] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [emailCodeSent, setEmailCodeSent] = useState(false);
  const [phoneCodeSent, setPhoneCodeSent] = useState(false);
  const [devCode, setDevCode] = useState<string | undefined>();
  const emailCooldown = useCooldown(RESEND_COOLDOWN_SECONDS);
  const phoneCooldown = useCooldown(RESEND_COOLDOWN_SECONDS);

  // The current step comes from the latest user data, not from local state.
  // A confirm only resolves after the user has been re-fetched, so the next
  // step appears only when the backend really reports the contact as verified,
  // and steps that are already satisfied are skipped.
  const emailVerified = !!user?.emailVerifiedAt;
  const phoneVerified = !!user?.phoneVerifiedAt;
  const step: "email" | "phone" | "done" = !emailVerified
    ? "email"
    : !phoneVerified
      ? "phone"
      : "done";

  async function handleEmailRequest() {
    setEmailError(null);
    try {
      const result = await requestEmailVerif.mutateAsync();
      setEmailCodeSent(true);
      setDevCode(result.devCode);
      emailCooldown.start();
    } catch (err) {
      setEmailError(getVerificationErrorMessage(err));
      if (isRateLimited(err)) {
        setEmailCodeSent(true);
        emailCooldown.start();
      }
    }
  }

  async function handleEmailConfirm() {
    setEmailError(null);
    if (!emailCode.trim()) {
      setEmailError("Enter the code");
      return;
    }
    try {
      await confirmEmailVerif.mutateAsync(emailCode.trim());
      setEmailCode("");
      setDevCode(undefined);
    } catch (err) {
      setEmailError(getApiErrorMessage(err));
    }
  }

  async function handlePhoneRequest() {
    setPhoneError(null);
    try {
      const result = await requestPhoneVerif.mutateAsync();
      setPhoneCodeSent(true);
      setDevCode(result.devCode);
      phoneCooldown.start();
    } catch (err) {
      setPhoneError(getVerificationErrorMessage(err));
      if (isRateLimited(err)) {
        setPhoneCodeSent(true);
        phoneCooldown.start();
      }
    }
  }

  async function handlePhoneConfirm() {
    setPhoneError(null);
    if (!phoneCode.trim()) {
      setPhoneError("Enter the code");
      return;
    }
    try {
      await confirmPhoneVerif.mutateAsync(phoneCode.trim());
      setPhoneCode("");
      setDevCode(undefined);
      // Both contacts are verified now: hand control back to the proposal form.
      onVerificationComplete();
    } catch (err) {
      setPhoneError(getApiErrorMessage(err));
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-border bg-surface-card p-6 shadow-lg">
        <h2 className="mb-6 text-lg font-bold text-text-primary">
          Verify your contact information
        </h2>

        {!user && (
          <div className="flex justify-center py-6">
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-border border-t-primary" />
          </div>
        )}

        {user && step === "done" && (
          <div className="mb-6 space-y-4">
            <p className="text-sm text-text-primary">
              Your email and phone number are verified.
            </p>
            <button
              onClick={onVerificationComplete}
              className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Back to proposal
            </button>
          </div>
        )}

        {user && step !== "done" && (
          <>
            {/* Step 1: Email */}
            <div className="mb-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                  {emailVerified ? (
                    <span className="text-xs font-bold text-success">✓</span>
                  ) : (
                    <span className="text-sm font-semibold text-primary">1</span>
                  )}
                </div>
                <span className="text-sm font-medium text-text-primary">Email</span>
              </div>

              {step === "email" && (
                <div className="ml-11 space-y-3">
                  <button
                    onClick={handleEmailRequest}
                    disabled={requestEmailVerif.isPending || emailCooldown.isCoolingDown}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-50 transition-colors"
                  >
                    📧{" "}
                    {requestEmailVerif.isPending
                      ? "Getting code..."
                      : emailCodeSent
                        ? emailCooldown.isCoolingDown
                          ? `Resend code (${emailCooldown.secondsLeft}s)`
                          : "Resend code"
                        : "Get Code"}
                  </button>

                  <DevCodeBanner code={devCode} onDismiss={() => setDevCode(undefined)} />

                  <div className="space-y-2">
                    <input
                      type="text"
                      value={emailCode}
                      onChange={(e) => setEmailCode(e.target.value)}
                      placeholder="Enter code"
                      className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary"
                    />
                    <button
                      onClick={handleEmailConfirm}
                      disabled={confirmEmailVerif.isPending}
                      className="flex w-full items-center justify-center gap-2 rounded-md bg-success px-4 py-2 text-sm font-medium text-white hover:bg-green-600 disabled:opacity-50 transition-colors"
                    >
                      ✅ {confirmEmailVerif.isPending ? "Verifying..." : "Confirm"}
                    </button>
                  </div>

                  {emailError && (
                    <p role="alert" className="text-xs text-error">
                      {emailError}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Step 2: Phone */}
            <div className="mb-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                  {phoneVerified ? (
                    <span className="text-xs font-bold text-success">✓</span>
                  ) : (
                    <span className={`text-sm font-semibold ${step === "phone" ? "text-primary" : "text-text-secondary"}`}>
                      2
                    </span>
                  )}
                </div>
                <span className={`text-sm font-medium ${step === "phone" ? "text-text-primary" : "text-text-secondary"}`}>
                  Phone
                </span>
              </div>

              {step === "phone" && (
                <div className="ml-11 space-y-3">
                  <button
                    onClick={handlePhoneRequest}
                    disabled={requestPhoneVerif.isPending || phoneCooldown.isCoolingDown}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-50 transition-colors"
                  >
                    📱{" "}
                    {requestPhoneVerif.isPending
                      ? "Getting code..."
                      : phoneCodeSent
                        ? phoneCooldown.isCoolingDown
                          ? `Resend code (${phoneCooldown.secondsLeft}s)`
                          : "Resend code"
                        : "Get Code"}
                  </button>

                  <DevCodeBanner code={devCode} onDismiss={() => setDevCode(undefined)} />

                  <div className="space-y-2">
                    <input
                      type="text"
                      value={phoneCode}
                      onChange={(e) => setPhoneCode(e.target.value)}
                      placeholder="Enter code"
                      className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary"
                    />
                    <button
                      onClick={handlePhoneConfirm}
                      disabled={confirmPhoneVerif.isPending}
                      className="flex w-full items-center justify-center gap-2 rounded-md bg-success px-4 py-2 text-sm font-medium text-white hover:bg-green-600 disabled:opacity-50 transition-colors"
                    >
                      ✅ {confirmPhoneVerif.isPending ? "Verifying..." : "Verify"}
                    </button>
                  </div>

                  {phoneError && (
                    <p role="alert" className="text-xs text-error">
                      {phoneError}
                    </p>
                  )}
                </div>
              )}
            </div>
          </>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-bg transition-colors"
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
  onClose: () => void;
  opportunityId: string;
  userIsVerified: boolean;
}

function ProposalFormModal({
  isOpen,
  onClose,
  opportunityId,
  userIsVerified,
}: ProposalFormModalProps) {
  const submitProposal = useSubmitProposal(opportunityId);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [justVerified, setJustVerified] = useState(false);

  const [formData, setFormData] = useState({
    coverLetter: "",
    technicalApproach: "",
    timeline: "",
    budget: "",
  });

  const [milestones, setMilestones] = useState<ProposedMilestone[]>([]);
  const [portfolioRefs, setPortfolioRefs] = useState("");

  const [showMilestoneForm, setShowMilestoneForm] = useState(false);
  const [newMilestone, setNewMilestone] = useState<ProposedMilestone>({
    title: "",
    description: "",
    amount: "",
    dueDate: undefined,
  });

  // Calculate totals
  const budgetNum = parseFloat(formData.budget) || 0;
  const totalMilestoneAmount = milestones.reduce((sum, m) => sum + (parseFloat(m.amount) || 0), 0);
  const unallocated = budgetNum - totalMilestoneAmount;

  function addMilestone() {
    if (!newMilestone.title.trim()) {
      alert("Milestone title is required");
      return;
    }
    if (!newMilestone.description.trim()) {
      alert("Milestone description is required");
      return;
    }
    if (!newMilestone.amount.trim()) {
      alert("Milestone amount is required");
      return;
    }

    const amount = parseFloat(newMilestone.amount);
    if (amount <= 0) {
      alert("Milestone amount must be greater than 0");
      return;
    }

    setMilestones([...milestones, newMilestone]);
    setNewMilestone({
      title: "",
      description: "",
      amount: "",
      dueDate: undefined,
    });
    setShowMilestoneForm(false);
  }

  function removeMilestone(index: number) {
    setMilestones(milestones.filter((_, i) => i !== index));
  }

  async function handleSubmit() {
    if (!formData.coverLetter.trim()) {
      alert("Cover letter is required");
      return;
    }
    if (!formData.technicalApproach.trim()) {
      alert("Technical approach is required");
      return;
    }
    if (!formData.timeline.trim()) {
      alert("Timeline is required");
      return;
    }
    if (!formData.budget.trim()) {
      alert("Budget is required");
      return;
    }
    if (milestones.length === 0) {
      alert("Add at least one milestone");
      return;
    }

    // If user is already verified, submit directly
    if (userIsVerified) {
      try {
        const payload: CreateProposalPayload = {
          coverLetter: formData.coverLetter,
          technicalApproach: formData.technicalApproach,
          timeline: formData.timeline,
          budget: formData.budget,
          proposedMilestones: milestones,
          portfolioRefs: portfolioRefs
            .split("\n")
            .map((ref) => ref.trim())
            .filter((ref) => ref.length > 0),
        };
        console.log("Submitting proposal:", payload);
        await submitProposal.mutateAsync(payload);
        setFormData({ coverLetter: "", technicalApproach: "", timeline: "", budget: "" });
        setMilestones([]);
        setPortfolioRefs("");
        setJustVerified(false);
        onClose();
      } catch (err) {
        console.error("Error submitting proposal:", err);
      }
      return;
    }

    // If not verified, show verification modal
    setShowVerificationModal(true);
  }

  function handleVerificationComplete() {
    // Deliberately does NOT submit. The form state above is untouched, so
    // closing the verification modal returns the user to their filled-in
    // proposal, and they decide when to press Submit Proposal.
    setShowVerificationModal(false);
    setJustVerified(true);
  }

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-surface-card p-6 shadow-lg">
          <h2 className="mb-4 text-lg font-bold text-text-primary">Submit Proposal</h2>

          <div className="mb-4 space-y-4">
            {/* Cover Letter */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Cover Letter *
              </label>
              <textarea
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                placeholder="Why are you interested in this opportunity?"
                rows={3}
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Technical Approach */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Technical Approach *
              </label>
              <textarea
                value={formData.technicalApproach}
                onChange={(e) => setFormData({ ...formData, technicalApproach: e.target.value })}
                placeholder="How will you approach this project?"
                rows={3}
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Timeline */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Timeline *
              </label>
              <input
                type="text"
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                placeholder="e.g., 2-4 weeks"
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Total Budget *
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="e.g., 5000"
                min="0"
                step="100"
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Milestones Section */}
            <div className="rounded-md border border-border bg-surface-bg p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">
                    Project Milestones *
                  </h3>
                  {budgetNum > 0 && (
                    <div className="mt-2 space-y-1">
                      <p className="text-xs text-text-secondary">
                        💰 Total Budget: ${budgetNum.toLocaleString()}
                      </p>
                      <p className="text-xs text-text-secondary">
                        ✓ Allocated: ${totalMilestoneAmount.toLocaleString()}
                      </p>
                      <p className={`text-xs font-medium ${
                        unallocated === 0 ? "text-success" :
                        unallocated > 0 ? "text-warning" :
                        "text-error"
                      }`}>
                        {unallocated === 0 
                          ? "✅ Budget fully allocated"
                          : unallocated > 0
                          ? `⚠️ $${unallocated.toLocaleString()} unallocated`
                          : `❌ $${Math.abs(unallocated).toLocaleString()} over budget`
                        }
                      </p>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setShowMilestoneForm(!showMilestoneForm)}
                  className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-dark"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>

              {/* Add Milestone Form */}
              {showMilestoneForm && (
                <div className="mb-3 space-y-2 rounded-md border border-primary/20 bg-primary/5 p-3">
                  <input
                    type="text"
                    value={newMilestone.title}
                    onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                    placeholder="Milestone title (e.g., Backend Setup)"
                    className="w-full rounded text-xs border border-border bg-surface-card px-2 py-1 text-text-primary"
                  />
                  <textarea
                    value={newMilestone.description}
                    onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                    placeholder="Milestone description"
                    rows={2}
                    className="w-full rounded text-xs border border-border bg-surface-card px-2 py-1 text-text-primary"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={newMilestone.amount}
                      onChange={(e) => setNewMilestone({ ...newMilestone, amount: e.target.value })}
                      placeholder="Amount (e.g., 1500)"
                      min="0"
                      step="100"
                      className="w-1/2 rounded text-xs border border-border bg-surface-card px-2 py-1 text-text-primary"
                    />
                    <input
                      type="date"
                      value={newMilestone.dueDate || ""}
                      onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value || undefined })}
                      className="w-1/2 rounded text-xs border border-border bg-surface-card px-2 py-1 text-text-primary"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={addMilestone}
                      className="flex-1 rounded text-xs font-medium bg-primary text-white hover:bg-primary-dark px-2 py-1"
                    >
                      Add Milestone
                    </button>
                    <button
                      onClick={() => setShowMilestoneForm(false)}
                      className="flex-1 rounded text-xs font-medium border border-border text-text-primary hover:bg-surface-bg px-2 py-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Milestones List */}
              <div className="space-y-2">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start justify-between rounded bg-surface-card p-3">
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-text-primary">{milestone.title}</p>
                      <p className="text-xs text-text-secondary mt-1">{milestone.description}</p>
                      <div className="mt-2 flex gap-3 text-xs text-text-secondary">
                        <span>💰 ${parseFloat(milestone.amount).toLocaleString()}</span>
                        {milestone.dueDate && <span>📅 {milestone.dueDate}</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => removeMilestone(index)}
                      className="ml-2 text-error hover:text-error-dark flex-shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {milestones.length === 0 && !showMilestoneForm && (
                <p className="text-xs text-text-secondary italic">No milestones added</p>
              )}
            </div>

            {/* Portfolio References */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Portfolio References (optional)
              </label>
              <textarea
                value={portfolioRefs}
                onChange={(e) => setPortfolioRefs(e.target.value)}
                placeholder="Enter portfolio links (one per line)"
                rows={3}
                className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="mt-1 text-xs text-text-secondary">
                Links to your portfolio items, GitHub repos, case studies, etc.
              </p>
            </div>
          </div>

          {justVerified && userIsVerified && (
            <div
              role="status"
              className="mb-4 rounded-md border border-success/20 bg-success/10 p-3"
            >
              <p className="text-xs font-medium text-success">
                Your email and phone number are verified. Review your proposal,
                then press Submit Proposal.
              </p>
            </div>
          )}

          {submitProposal.error && (
            <div className="mb-4 rounded-md border border-error/20 bg-error/10 p-3">
              <p className="text-xs text-error font-medium">Error:</p>
              <p className="text-xs text-error mt-1">{getApiErrorMessage(submitProposal.error)}</p>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-bg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitProposal.isPending}
              className="flex-1 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-50 transition-colors"
            >
              {submitProposal.isPending ? "Submitting..." : "Submit Proposal"}
            </button>
          </div>
        </div>
      </div>

      <CombinedVerificationModal
        isOpen={showVerificationModal}
        onClose={() => setShowVerificationModal(false)}
        onVerificationComplete={handleVerificationComplete}
      />
    </>
  );
}

// ============================================================================
// OPPORTUNITY DETAILS PAGE
// ============================================================================

export default function OpportunityDetailsPage() {
  const params = useParams();
  const opportunityId = params.id as string;

  const { data: opportunity, isLoading, error } = useOpportunity(opportunityId);
  const { data: user } = useDashboardUser();
  const { data: proposals } = useProposalsForOpportunity(opportunityId);

  const [showProposalModal, setShowProposalModal] = useState(false);

  // Check if user is already verified
  const userIsVerified = !!(user?.emailVerifiedAt && user?.phoneVerifiedAt);

  // Check if user has already submitted a proposal for this opportunity
  const userAlreadyProposed = proposals?.some(
    (p) => p.expertUserId === user?.id
  ) ?? false;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-error/20 bg-error/10 p-4">
        <p className="text-sm font-medium text-error">Failed to load opportunity</p>
        <p className="text-xs text-error/80 mt-1">{getApiErrorMessage(error)}</p>
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="rounded-lg border border-border bg-surface-card p-8 text-center">
        <p className="text-text-secondary">Opportunity not found</p>
      </div>
    );
  }

  return (
    <div className="mx-auto mb-10 max-w-4xl px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="mb-2 text-3xl font-bold text-text-primary">{opportunity.title}</h1>
        <div className="flex flex-wrap gap-3">
          <StatusBadge status={opportunity.status} />
          <TypeBadge type={opportunity.type} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="rounded-lg border border-border bg-surface-card p-6">
            <h2 className="mb-3 text-lg font-semibold text-text-primary">Description</h2>
            <p className="text-text-secondary whitespace-pre-wrap">{opportunity.description}</p>
          </div>

          {/* Objectives */}
          {opportunity.objectives && (
            <div className="rounded-lg border border-border bg-surface-card p-6">
              <h2 className="mb-3 text-lg font-semibold text-text-primary">Objectives</h2>
              <p className="text-text-secondary whitespace-pre-wrap">{opportunity.objectives}</p>
            </div>
          )}

          {/* Skills Required */}
          {opportunity.requiredSkills && opportunity.requiredSkills.length > 0 && (
            <div className="rounded-lg border border-border bg-surface-card p-6">
              <h2 className="mb-3 text-lg font-semibold text-text-primary">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {opportunity.requiredSkills.map((skill) => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <div className="sticky top-4 space-y-4">
            {/* Details Card */}
            <div className="rounded-lg border border-border bg-surface-card p-6">
              <h3 className="mb-4 font-semibold text-text-primary">Details</h3>
              <div className="space-y-3">
                {opportunity.timeline && (
                  <DetailRow label="Timeline" value={opportunity.timeline} />
                )}
                {opportunity.industry && (
                  <DetailRow label="Industry" value={opportunity.industry} />
                )}
                <DetailRow label="Type" value={opportunity.type.replace("_", " ")} />
                <DetailRow label="Status" value={opportunity.status} />
                {opportunity.budgetMin && opportunity.budgetMax && (
                  <DetailRow
                    label="Budget"
                    value={`${opportunity.currency} ${opportunity.budgetMin} - ${opportunity.budgetMax}`}
                  />
                )}
                {opportunity.location && (
                  <DetailRow label="Location" value={opportunity.location} />
                )}
                <DetailRow label="Remote Type" value={opportunity.remoteType} />
                <DetailRow label="Experts Needed" value={opportunity.numberOfExpertsNeeded.toString()} />
              </div>
            </div>

            {/* Apply Button */}
            {opportunity.status === "open" && (
              <>
                <button
                  onClick={() => !userAlreadyProposed && setShowProposalModal(true)}
                  disabled={userAlreadyProposed}
                  className={`w-full rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    userAlreadyProposed
                      ? "border border-success/20 bg-success/10 text-success cursor-not-allowed opacity-75"
                      : "bg-primary text-white hover:bg-primary-dark"
                  }`}
                >
                  {userAlreadyProposed ? "✓ Already Applied" : "Apply Now"}
                </button>
                {userAlreadyProposed && (
                  <p className="mt-2 text-center text-xs text-success font-medium">
                    You&apos;ve already submitted a proposal for this opportunity
                  </p>
                )}
              </>
            )}

            {/* Status Badge if Closed */}
            {opportunity.status !== "open" && (
              <div className="rounded-md border border-border bg-surface-bg p-3 text-center">
                <p className="text-xs font-medium text-text-secondary">
                  This opportunity is {opportunity.status}
                </p>
              </div>
            )}

            {/* Verification Status */}
            {opportunity.status === "open" && (
              <div
                className={`rounded-md border p-3 ${
                  userIsVerified
                    ? "border-success/20 bg-success/10"
                    : "border-warning/20 bg-warning/10"
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    userIsVerified ? "text-success" : "text-warning"
                  }`}
                >
                  {userIsVerified
                    ? "✅ You're verified - ready to apply"
                    : "⚠️ Verify email & phone to apply"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Proposal Modal */}
      <ProposalFormModal
        isOpen={showProposalModal}
        onClose={() => setShowProposalModal(false)}
        opportunityId={opportunityId}
        userIsVerified={userIsVerified}
      />
    </div>
  );
}
