"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Briefcase, MapPin, Clock, DollarSign, Users, X } from "lucide-react";
import { useOpportunity, useSubmitProposal } from "@/hooks/useOpportunities";
import { Button } from "@/components/ui/button";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import type { Opportunity, OpportunityStatus, OpportunityType, CreateProposalPayload } from "@/types/opportunity";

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

// PROPOSAL FORM MODAL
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

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccessMessage(null);

    try {
      await submitProposal.mutateAsync(formData as CreateProposalPayload);

      setSuccessMessage("Proposal submitted successfully! ✅");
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
      // Error shown below
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl rounded-lg bg-surface-card p-6 shadow-xl mx-4">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-text-primary">Submit Proposal</h2>
            <p className="mt-1 text-sm text-text-secondary">{opportunityTitle}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-2 hover:bg-surface-bg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Cover Letter *
            </label>
            <textarea
              value={formData.coverLetter}
              onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
              placeholder="Tell them why you're interested..."
              required
              className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
            />
          </div>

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

          {successMessage && (
            <div className="rounded-md bg-success/10 px-4 py-3 text-sm text-success">
              {successMessage}
            </div>
          )}

          {submitProposal.error && (
            <div className="rounded-md bg-error/10 px-4 py-3 text-sm text-error">
              {getApiErrorMessage(submitProposal.error)}
            </div>
          )}

          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitProposal.isPending}
              className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-bg disabled:opacity-50"
            >
              Cancel
            </button>
            <Button
              type="submit"
              disabled={submitProposal.isPending}
            >
              Submit Proposal
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// OPPORTUNITY DETAILS CONTENT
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">{opportunity.title}</h1>
        <div className="mt-3 flex items-center gap-2">
          <TypeBadge type={opportunity.type} />
          <StatusBadge status={opportunity.status} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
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

          {opportunity.description && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Description</h2>
              <p className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">
                {opportunity.description}
              </p>
            </div>
          )}

          {opportunity.objectives && opportunity.objectives.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Objectives</h2>
              <p className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">
                {opportunity.objectives}
              </p>
            </div>
          )}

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
                {opportunity.languageRequirements && (
                  <DetailRow
                    icon={Users}
                    label="Languages"
                    value={opportunity.languageRequirements}
                  />
                )}
              </div>
            </div>
          )}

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

        <div className="lg:col-span-1">
          <div className="sticky top-6 rounded-lg border border-border bg-surface-card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">About the Employer</h3>

            {opportunity.employerUser?.photoUrl && (
              <img
                src={opportunity.employerUser.photoUrl}
                alt={opportunity.employerUser.displayName}
                className="h-16 w-16 rounded-full mb-4"
              />
            )}

            <p className="font-medium text-text-primary mb-1">
              {opportunity.employerUser?.displayName}
            </p>

            <p className="text-xs text-text-secondary mb-4">
              Posted {new Date(opportunity.createdAt).toLocaleDateString()}
            </p>

            <div className="mb-6 rounded-md bg-primary/10 px-3 py-2">
              <p className="text-xs font-medium text-primary uppercase">
                {opportunity.numberOfExpertsNeeded} Expert{opportunity.numberOfExpertsNeeded > 1 ? "s" : ""} Needed
              </p>
            </div>

            <div className="mb-6">
              <p className="text-xs font-medium text-text-secondary uppercase mb-2">Status</p>
              <StatusBadge status={opportunity.status} />
            </div>

            {isTutor && opportunity.status === "open" && (
              <Button
                onClick={() => setShowApplyModal(true)}
                className="w-full"
              >
                Apply Now
              </Button>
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

      <ProposalFormModal
        isOpen={showApplyModal}
        opportunityId={opportunity.id}
        opportunityTitle={opportunity.title}
        onClose={() => setShowApplyModal(false)}
      />
    </>
  );
}

// PAGE COMPONENT
export default function OpportunityDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const opportunityId = params.id as string;

  const { data: opportunity, isLoading, error } = useOpportunity(opportunityId);

  return (
    <div className="mx-auto mt-6 mb-10 max-w-5xl px-4">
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