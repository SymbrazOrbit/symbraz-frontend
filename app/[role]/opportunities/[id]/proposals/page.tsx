"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Check, X, RotateCcw, Users } from "lucide-react";
import {
  useProposalsForOpportunity,
  useShortlistProposal,
  useRejectProposal,
  useRequestProposalRevision,
  useAcceptProposal,
} from "@/hooks/useOpportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import type { Proposal, ProposalStatus } from "@/types/opportunity";

// ============================================================================
// STATUS BADGE
// ============================================================================

function StatusBadge({ status }: { status: ProposalStatus }) {
  const styles: Record<ProposalStatus, string> = {
    submitted: "bg-primary/10 text-primary",
    shortlisted: "bg-success/10 text-success",
    accepted: "bg-success/10 text-success",
    rejected: "bg-error/10 text-error",
    revision_requested: "bg-warning/10 text-warning",
    withdrawn: "bg-text-secondary/10 text-text-secondary",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}

// ============================================================================
// PROPOSAL CARD
// ============================================================================

function ProposalCard({
  proposal,
  opportunityId,
}: {
  proposal: Proposal;
  opportunityId: string;
}) {
  const shortlist = useShortlistProposal(opportunityId);
  const reject = useRejectProposal(opportunityId);
  const requestRevision = useRequestProposalRevision(opportunityId);
  const accept = useAcceptProposal(opportunityId);
  const [error, setError] = useState<string | null>(null);

  const isPending = shortlist.isPending || reject.isPending || requestRevision.isPending;
  const canAct = proposal.status === "submitted" || proposal.status === "shortlisted";

  // Defensive: handle missing expertUser
  const expertName = proposal.expertUser?.displayName || "Unknown Expert";
  // const expertEmail = proposal.expertUser?.email || "No email provided";
  const expertEmail = "No email provided";

  async function handle(action: () => Promise<unknown>) {
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="rounded-lg border border-border bg-surface-card p-6">
      {/* Header: Expert Name + Status */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{expertName}</h3>
          <p className="mt-1 text-sm text-text-secondary">{expertEmail}</p>
        </div>
        <StatusBadge status={proposal.status} />
      </div>

      {/* Cover Letter Preview */}
      <div className="mb-4">
        <p className="text-xs font-medium text-text-secondary mb-1">Cover Letter</p>
        <p className="text-sm text-text-primary line-clamp-3">{proposal.coverLetter}</p>
      </div>

      {/* Budget */}
      <div className="mb-4">
        <p className="text-xs font-medium text-text-secondary">Proposed Budget</p>
        <p className="text-lg font-bold text-primary">
          ${parseFloat(proposal.budget).toLocaleString()}
        </p>
      </div>

      {/* Milestones */}
      {proposal.proposedMilestones && proposal.proposedMilestones.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-medium text-text-secondary mb-2">Milestones</p>
          <div className="flex flex-wrap gap-2">
            {proposal.proposedMilestones.map((milestone, idx) => (
              <div key={idx} className="rounded bg-surface-bg px-3 py-2">
                <p className="text-xs font-medium text-text-primary">{milestone.title}</p>
                <p className="text-xs text-text-secondary">
                  ${parseFloat(milestone.amount).toLocaleString()}
                </p>
                {milestone.dueDate && (
                  <p className="text-xs text-text-secondary mt-1">Due: {milestone.dueDate}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timeline & Technical Approach */}
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium text-text-secondary">Timeline</p>
          <p className="text-sm text-text-primary">{proposal.timeline}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-text-secondary">Technical Approach</p>
          <p className="text-sm text-text-primary line-clamp-2">
            {proposal.technicalApproach}
          </p>
        </div>
      </div>

      {/* Portfolio References */}
      {proposal.portfolioRefs && proposal.portfolioRefs.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-medium text-text-secondary mb-2">Portfolio</p>
          <div className="space-y-1">
            {proposal.portfolioRefs.map((ref, idx) => (
              <a
                key={idx}
                href={ref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:text-primary-dark underline block truncate"
                title={ref}
              >
                {ref}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Metadata Footer */}
      <div className="mb-4 border-t border-border pt-3 text-xs text-text-secondary space-y-1">
        <p>Submitted: {new Date(proposal.createdAt).toLocaleDateString()}</p>
        {proposal.updatedAt !== proposal.createdAt && (
          <p>Updated: {new Date(proposal.updatedAt).toLocaleDateString()}</p>
        )}
      </div>

      {/* Action Buttons */}
      {canAct && (
        <div className="mb-4 flex flex-wrap gap-2">
          {proposal.status === "submitted" && (
            <Button
              size="sm"
              variant="primary"
              onClick={() => handle(() => shortlist.mutateAsync(proposal.id))}
              disabled={isPending}
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Shortlist
            </Button>
          )}
          {proposal.status === "shortlisted" && (
            <Button
              size="sm"
              variant="primary"
              onClick={() => handle(() => accept.mutateAsync(proposal.id))}
              disabled={isPending}
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Move to Interview
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => handle(() => requestRevision.mutateAsync(proposal.id))}
            disabled={isPending}
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1" />
            Request Revision
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handle(() => reject.mutateAsync(proposal.id))}
            disabled={isPending}
          >
            <X className="h-3.5 w-3.5 mr-1" />
            Reject
          </Button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="rounded-md border border-error/20 bg-error/10 px-3 py-2">
          <p className="text-xs text-error font-medium">Error:</p>
          <p className="text-xs text-error mt-1">{error}</p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PROPOSALS PAGE
// ============================================================================

export default function OpportunityProposalsPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;
  const opportunityId = params.id as string;

  const { data: proposals, isLoading, error } = useProposalsForOpportunity(opportunityId);

  return (
    <div className="mx-auto mt-6 mb-10 max-w-4xl px-4">
      {/* Back Button */}
      <button
        onClick={() => router.push(`/${role}/opportunities`)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Opportunities
      </button>

      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Proposals</h1>
        {proposals && (
          <p className="mt-2 text-sm text-text-secondary">
            {proposals.length} proposal{proposals.length !== 1 ? "s" : ""} received
          </p>
        )}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="rounded-lg border border-error/20 bg-error/10 p-6 text-center">
          <p className="text-sm font-medium text-error">Failed to load proposals</p>
          <p className="mt-1 text-xs text-error/80">{getApiErrorMessage(error)}</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && proposals?.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <Users className="mx-auto h-10 w-10 text-text-secondary" />
          <h3 className="mt-4 font-semibold text-text-primary">No proposals yet</h3>
          <p className="mt-1 text-sm text-text-secondary">
            Once experts start applying, their proposals will appear here.
          </p>
        </div>
      )}

      {/* Proposals List */}
      {!isLoading && proposals && proposals.length > 0 && (
        <div className="space-y-4">
          {proposals.map((p) => (
            <ProposalCard key={p.id} proposal={p} opportunityId={opportunityId} />
          ))}
        </div>
      )}
    </div>
  );
}
