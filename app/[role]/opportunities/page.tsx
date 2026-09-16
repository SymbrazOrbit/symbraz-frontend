"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Briefcase, Users, Pencil, ArrowRight, DollarSign, Calendar } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import {
  useMyOpportunities,
  usePublishOpportunity,
  useCloseOpportunity,
} from "@/hooks/useOpportunities";
import { searchOpportunities } from "@/api/opportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import type { Opportunity, OpportunityStatus } from "@/types/opportunity";

function StatusBadge({ status }: { status: OpportunityStatus }) {
  const styles: Record<OpportunityStatus, string> = {
    draft: "bg-text-secondary/10 text-text-secondary",
    open: "bg-success/10 text-success",
    closed: "bg-border text-text-secondary",
    filled: "bg-primary/10 text-primary",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}

// ============================================================================
// TUTOR: Browse Opportunities (Read-Only)
// ============================================================================

function TutorOpportunityCard({ opportunity, role }: { opportunity: Opportunity; role: string }) {
  const budgetRange = opportunity.budgetMin && opportunity.budgetMax
    ? `${opportunity.currency} ${opportunity.budgetMin} - ${opportunity.budgetMax}`
    : opportunity.budgetMin
    ? `${opportunity.currency} ${opportunity.budgetMin}+`
    : null;

  const deadline = opportunity.deadline
    ? new Date(opportunity.deadline).toLocaleDateString()
    : null;

  return (
    <div className="rounded-lg border border-border bg-surface-card p-5 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{opportunity.title}</h3>
          <p className="mt-1 text-sm text-text-secondary">
            {opportunity.employerUser?.displayName || "Unknown Employer"}
          </p>
        </div>
      </div>

      <p className="text-sm text-text-primary line-clamp-2 mb-4">
        {opportunity.description}
      </p>

      <div className="space-y-2 mb-4 text-sm text-text-secondary">
        {budgetRange && (
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            {budgetRange}
          </div>
        )}
        {deadline && (
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Deadline: {deadline}
          </div>
        )}
      </div>

      <Link
        href={`/${role}/opportunities/${opportunity.id}`}
        className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
      >
        View Details
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

// ============================================================================
// EMPLOYER: Manage Opportunities
// ============================================================================

function EmployerOpportunityCard({ opportunity, role }: { opportunity: Opportunity; role: string }) {
  const publishOpportunity = usePublishOpportunity();
  const closeOpportunity = useCloseOpportunity();
  const [cardError, setCardError] = useState<string | null>(null);

  async function handlePublishClick() {
    setCardError(null);
    try {
      await publishOpportunity.mutateAsync(opportunity.id);
    } catch (err) {
      setCardError(getApiErrorMessage(err));
    }
  }

  async function handleCloseClick() {
    setCardError(null);
    try {
      await closeOpportunity.mutateAsync(opportunity.id);
    } catch (err) {
      setCardError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="rounded-lg border border-border bg-surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-text-primary">{opportunity.title}</h3>
          <p className="mt-1 text-sm text-text-secondary line-clamp-2">
            {opportunity.description}
          </p>
        </div>
        <StatusBadge status={opportunity.status} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-text-secondary">
          {opportunity.numberOfExpertsNeeded} expert
          {opportunity.numberOfExpertsNeeded > 1 ? "s" : ""} needed
        </span>

        <div className="flex gap-2 flex-wrap">
          {opportunity.status !== "closed" && (
            <Link
              href={`/${role}/opportunities/${opportunity.id}/edit`}
              className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-bg"
            >
              <Pencil className="h-3 w-3" />
              Edit
            </Link>
          )}

          <Link
            href={`/${role}/opportunities/${opportunity.id}/proposals`}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-bg"
          >
            <Users className="h-3 w-3" />
            Proposals
          </Link>

          {opportunity.status === "draft" && (
            <Button
              size="sm"
              variant="outline"
              onClick={handlePublishClick}
              disabled={publishOpportunity.isPending}
            >
              Publish
            </Button>
          )}

          {opportunity.status === "open" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={handleCloseClick}
              disabled={closeOpportunity.isPending}
            >
              Close
            </Button>
          )}
        </div>
      </div>

      {cardError && (
        <p className="mt-3 rounded-md bg-error/10 px-3 py-2 text-xs text-error">
          {cardError}
        </p>
      )}
    </div>
  );
}

// ============================================================================
// PAGE COMPONENT
// ============================================================================

export default function OpportunitiesPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  // Tutor: Fetch all open opportunities
  const tutorQuery = useQuery({
    queryKey: ["opportunities-browse"],
    queryFn: () => searchOpportunities({ status: "open" }),
    enabled: role === "tutor",
  });

  // Employer: Fetch their own opportunities
  const employerQuery = useMyOpportunities();

  const isTutor = role === "tutor";
  const { data: opportunities, isLoading, error } =
    isTutor ? tutorQuery : employerQuery;

  return (
    <div className="mx-auto mt-6 mb-10 max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          {isTutor ? (
            <>
              <h1 className="text-2xl font-bold text-text-primary">Browse Opportunities</h1>
              <p className="mt-1 text-sm text-text-secondary">
                Find and apply for available consulting opportunities
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-text-primary">My Opportunities</h1>
              <p className="mt-1 text-sm text-text-secondary">
                Manage the roles and projects you&apos;re hiring for
              </p>
            </>
          )}
        </div>

        {!isTutor && (
          <Button onClick={() => router.push(`/${role}/opportunities/new`)}>
            <Plus className="h-4 w-4" />
            Post opportunity
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-error/20 bg-error/5 p-6 text-center">
          <p className="text-sm text-error">
            {isTutor ? "Failed to load opportunities." : "Failed to load your opportunities."}
          </p>
        </div>
      )}

      {!isLoading && !error && opportunities?.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <Briefcase className="mx-auto h-10 w-10 text-text-secondary" />
          <h3 className="mt-4 font-semibold text-text-primary">
            {isTutor ? "No opportunities available" : "No opportunities yet"}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">
            {isTutor
              ? "Check back soon for new consulting opportunities."
              : "Post your first opportunity to start receiving proposals from experts."}
          </p>
          {!isTutor && (
            <Button className="mt-4" onClick={() => router.push(`/${role}/opportunities/new`)}>
              <Plus className="h-4 w-4" />
              Post opportunity
            </Button>
          )}
        </div>
      )}

      {!isLoading && opportunities && opportunities.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {opportunities.map((opp) =>
            isTutor ? (
              <TutorOpportunityCard key={opp.id} opportunity={opp} role={role} />
            ) : (
              <EmployerOpportunityCard key={opp.id} opportunity={opp} role={role} />
            )
          )}
        </div>
      )}
    </div>
  );
}