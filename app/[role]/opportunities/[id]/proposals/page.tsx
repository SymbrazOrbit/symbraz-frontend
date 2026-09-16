"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Check, X, RotateCcw, Users } from "lucide-react";
import {
  useProposalsForOpportunity,
  useShortlistProposal,
  useRejectProposal,
  useRequestProposalRevision,
} from "@/hooks/useOpportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import type { Proposal, ProposalStatus } from "@/types/opportunity";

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

function ProposalCard({ proposal, opportunityId }: { proposal: Proposal; opportunityId: string }) {
  const shortlist = useShortlistProposal(opportunityId);
  const reject = useRejectProposal(opportunityId);
  const requestRevision = useRequestProposalRevision(opportunityId);
  const [error, setError] = useState<string | null>(null);

  const isPending = shortlist.isPending || reject.isPending || requestRevision.isPending;
  const canAct = proposal.status === "submitted" || proposal.status === "shortlisted";

  async function handle(action: () => Promise<unknown>) {
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="rounded-lg border border-border bg-surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-text-primary">
            {proposal.expertUser.displayName}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">
            Budget: {proposal.budget}
          </p>
        </div>
        <StatusBadge status={proposal.status} />
      </div>

      <p className="mt-3 text-sm text-text-secondary line-clamp-3">
        {proposal.coverLetter}
      </p>

      {canAct && (
        <div className="mt-4 flex flex-wrap gap-2">
          {proposal.status === "submitted" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handle(() => shortlist.mutateAsync(proposal.id))}
              disabled={isPending}
            >
              <Check className="h-3.5 w-3.5" />
              Shortlist
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handle(() => requestRevision.mutateAsync(proposal.id))}
            disabled={isPending}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Request revision
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handle(() => reject.mutateAsync(proposal.id))}
            disabled={isPending}
          >
            <X className="h-3.5 w-3.5" />
            Reject
          </Button>
        </div>
      )}

      {error && (
        <p className="mt-3 rounded-md bg-error/10 px-3 py-2 text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default function OpportunityProposalsPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;
  const opportunityId = params.id as string;

  const { data: proposals, isLoading, error } = useProposalsForOpportunity(opportunityId);

  return (
    <div className="mx-auto mt-6 mb-10 max-w-3xl">
      <button
        onClick={() => router.push(`/${role}/opportunities`)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Opportunities
      </button>

      <h1 className="mb-8 text-2xl font-bold text-text-primary">Proposals</h1>

      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-error/20 bg-error/5 p-6 text-center">
          <p className="text-sm text-error">Failed to load proposals.</p>
        </div>
      )}

      {!isLoading && !error && proposals?.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <Users className="mx-auto h-10 w-10 text-text-secondary" />
          <h3 className="mt-4 font-semibold text-text-primary">
            No proposals yet
          </h3>
          <p className="mt-1 text-sm text-text-secondary">
            Once experts start applying, their proposals will appear here.
          </p>
        </div>
      )}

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