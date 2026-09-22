"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Check,
  X,
  RotateCcw,
  ArrowLeft,
  Filter,
  ChevronDown,
  Search,
  Calendar,
  DollarSign,
  Briefcase,
  AlertCircle,
} from "lucide-react";
import {
  useShortlistProposal,
  useRejectProposal,
  useRequestProposalRevision,
  useProposalsMe,
  useShortlistProposalAny,
  useRejectProposalAny,
  useAcceptProposalAny,
  useRequestProposalRevisionAny,
} from "@/hooks/useOpportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import type { Proposal, ProposalStatus } from "@/types/opportunity";

// ============================================================================
// TYPES
// ============================================================================

interface ProposalFilters {
  searchQuery: string;
  status: ProposalStatus[];
  dateFrom: string | null;
  dateTo: string | null;
  budgetMin: number | null;
  budgetMax: number | null;
  sortBy: "recent" | "budget" | "expert";
}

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
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}
    >
      {status.replace("_", " ")}
    </span>
  );
}

// ============================================================================
// PROPOSAL ROW/CARD
// ============================================================================

function ProposalRow({
  proposal,
  onAction,
}: {
  proposal: Proposal;
  onAction: (action: string, proposalId: string) => Promise<void>;
}) {
  const [actionError, setActionError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const canAct =
    proposal.status === "submitted" || proposal.status === "shortlisted";

  const expertName = proposal.expertUser?.displayName || "Unknown Expert";
  const budgetNum = parseFloat(proposal.budget);

  async function handleAction(action: string) {
    setActionError(null);
    setIsLoading(true);
    try {
      await onAction(action, proposal.id);
    } catch (err) {
      setActionError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-border bg-surface-card p-5 hover:border-primary/30 transition-colors">
      {/* Header */}
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{expertName}</h3>
          <p className="mt-1 text-sm text-text-secondary">
            {proposal.opportunity?.title || "Unknown Opportunity"}
          </p>
        </div>
        <StatusBadge status={proposal.status} />
      </div>

      {/* Cover Letter Preview */}
      <p className="mb-3 text-sm text-text-primary line-clamp-2">
        {proposal.coverLetter}
      </p>

      {/* Info Grid */}
      <div className="mb-3 grid gap-3 grid-cols-2 sm:grid-cols-4 text-xs">
        <div>
          <p className="text-text-secondary font-medium">Budget</p>
          <p className="mt-1 text-text-primary font-semibold">
            ${budgetNum.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-text-secondary font-medium">Timeline</p>
          <p className="mt-1 text-text-primary">{proposal.timeline}</p>
        </div>
        <div>
          <p className="text-text-secondary font-medium">Submitted</p>
          <p className="mt-1 text-text-primary">
            {new Date(proposal.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div>
          <p className="text-text-secondary font-medium">Milestones</p>
          <p className="mt-1 text-text-primary">
            {proposal.proposedMilestones?.length || 0}
          </p>
        </div>
      </div>

      {/* Milestones Preview */}
      {proposal.proposedMilestones &&
        proposal.proposedMilestones.length > 0 && (
          <div className="mb-3">
            <p className="mb-2 text-xs font-medium text-text-secondary">
              Milestones:
            </p>
            <div className="flex flex-wrap gap-2">
              {proposal.proposedMilestones.slice(0, 3).map((m, idx) => (
                <div key={idx} className="rounded bg-surface-bg px-2 py-1">
                  <p className="text-xs text-text-primary font-medium">
                    {m.title}
                  </p>
                  <p className="text-xs text-text-secondary">
                    ${parseFloat(m.amount).toLocaleString()}
                  </p>
                </div>
              ))}
              {proposal.proposedMilestones.length > 3 && (
                <div className="rounded bg-surface-bg px-2 py-1">
                  <p className="text-xs text-text-secondary">
                    +{proposal.proposedMilestones.length - 3} more
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

      {/* Actions */}
      {canAct && (
        <div className="mb-3 flex flex-wrap gap-2">
          {proposal.status === "submitted" && (
            <Button
              size="sm"
              variant="primary"
              onClick={() => handleAction("shortlist")}
              disabled={isLoading}
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Shortlist
            </Button>
          )}
          {proposal.status === "shortlisted" && (
            <Button
              size="sm"
              variant="primary"
              onClick={() => handleAction("accept")}
              disabled={isLoading}
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Accept
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAction("revision")}
            disabled={isLoading}
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1" />
            Request Revision
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleAction("reject")}
            disabled={isLoading}
          >
            <X className="h-3.5 w-3.5 mr-1" />
            Reject
          </Button>
        </div>
      )}

      {/* Error Message */}
      {actionError && (
        <div className="rounded-md border border-error/20 bg-error/10 px-3 py-2">
          <p className="text-xs text-error font-medium">Error: {actionError}</p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// FILTER PANEL
// ============================================================================

function FilterPanel({
  filters,
  setFilters,
}: {
  filters: ProposalFilters;
  setFilters: (f: ProposalFilters) => void;
}) {
  const statusOptions: ProposalStatus[] = [
    "submitted",
    "shortlisted",
    "accepted",
    "rejected",
    "revision_requested",
    "withdrawn",
  ];

  const toggleStatus = (status: ProposalStatus) => {
    if (filters.status.includes(status)) {
      setFilters({
        ...filters,
        status: filters.status.filter((s) => s !== status),
      });
    } else {
      setFilters({ ...filters, status: [...filters.status, status] });
    }
  };

  const hasActiveFilters =
    filters.searchQuery ||
    filters.status.length > 0 ||
    filters.budgetMin !== null ||
    filters.budgetMax !== null ||
    filters.dateFrom !== null ||
    filters.dateTo !== null;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4 font-semibold text-text-primary">Filters</h3>

        {hasActiveFilters && (
          <button
            onClick={() =>
              setFilters({
                searchQuery: "",
                status: [],
                dateFrom: null,
                dateTo: null,
                budgetMin: null,
                budgetMax: null,
                sortBy: "recent",
              })
            }
            className="mb-4 text-xs font-medium text-primary hover:text-primary-dark"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Status Filter */}
      <div>
        <h4 className="mb-3 text-sm font-medium text-text-primary">Status</h4>
        <div className="space-y-2">
          {statusOptions.map((status) => (
            <label
              key={status}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.status.includes(status)}
                onChange={() => toggleStatus(status)}
                className="h-4 w-4 rounded border-border"
              />
              <span className="text-sm text-text-secondary capitalize">
                {status.replace("_", " ")}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Budget Range */}
      <div>
        <h4 className="mb-3 text-sm font-medium text-text-primary">
          Budget Range
        </h4>
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Min budget"
            value={filters.budgetMin ?? ""}
            onChange={(e) =>
              setFilters({
                ...filters,
                budgetMin: e.target.value ? parseInt(e.target.value) : null,
              })
            }
            className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary"
          />
          <input
            type="number"
            placeholder="Max budget"
            value={filters.budgetMax ?? ""}
            onChange={(e) =>
              setFilters({
                ...filters,
                budgetMax: e.target.value ? parseInt(e.target.value) : null,
              })
            }
            className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary"
          />
        </div>
      </div>

      {/* Date Range */}
      <div>
        <h4 className="mb-3 text-sm font-medium text-text-primary">
          Date Range
        </h4>
        <div className="space-y-2">
          <input
            type="date"
            value={filters.dateFrom ?? ""}
            onChange={(e) =>
              setFilters({
                ...filters,
                dateFrom: e.target.value || null,
              })
            }
            className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary"
          />
          <input
            type="date"
            value={filters.dateTo ?? ""}
            onChange={(e) =>
              setFilters({
                ...filters,
                dateTo: e.target.value || null,
              })
            }
            className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary"
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE COMPONENT
// ============================================================================

export default function AllProposalsPage() {
  const params = useParams();
  const role = params.role as string;

  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<ProposalFilters>({
    searchQuery: "",
    status: [],
    dateFrom: null,
    dateTo: null,
    budgetMin: null,
    budgetMax: null,
    sortBy: "recent",
  });

  const { data: proposals = [], isLoading, error } = useProposalsMe();

  // Hooks for actions
  const shortlist = useShortlistProposalAny();
  const reject = useRejectProposalAny();
  const requestRevision = useRequestProposalRevisionAny();
  const accept = useAcceptProposalAny();

  // Filter and sort proposals
  const filteredProposals = useMemo(() => {
    let results: Proposal[] = Array.isArray(proposals) ? proposals : [];

    // Search
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      results = results.filter(
        (p: Proposal) =>
          p.expertUser?.displayName?.toLowerCase().includes(query) ||
          p.opportunity?.title?.toLowerCase().includes(query) ||
          p.coverLetter.toLowerCase().includes(query),
      );
    }

    // Status filter
    if (filters.status.length > 0) {
      results = results.filter((p: Proposal) =>
        filters.status.includes(p.status),
      );
    }

    // Budget filter
    if (filters.budgetMin !== null) {
      results = results.filter((p: Proposal) => {
        const budget = parseFloat(p.budget);
        return budget >= filters.budgetMin!;
      });
    }
    if (filters.budgetMax !== null) {
      results = results.filter((p: Proposal) => {
        const budget = parseFloat(p.budget);
        return budget <= filters.budgetMax!;
      });
    }

    // Date filter
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom).getTime();
      results = results.filter(
        (p: Proposal) => new Date(p.createdAt).getTime() >= fromDate,
      );
    }
    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo).getTime();
      results = results.filter(
        (p: Proposal) => new Date(p.createdAt).getTime() <= toDate,
      );
    }

    // Sorting
    if (filters.sortBy === "budget") {
      results = [...results].sort((a: Proposal, b: Proposal) => {
        const budgetA = parseFloat(a.budget);
        const budgetB = parseFloat(b.budget);
        return budgetB - budgetA;
      });
    } else if (filters.sortBy === "expert") {
      results = [...results].sort((a: Proposal, b: Proposal) =>
        (a.expertUser?.displayName || "").localeCompare(
          b.expertUser?.displayName || "",
        ),
      );
    } else {
      // Recent (default)
      results = [...results].sort(
        (a: Proposal, b: Proposal) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    }

    return results;
  }, [proposals, filters]);

  async function handleProposalAction(action: string, proposalId: string) {
    try {
      if (action === "shortlist") {
        await shortlist.mutateAsync(proposalId);
      } else if (action === "accept") {
        await accept.mutateAsync(proposalId);
      } else if (action === "reject") {
        await reject.mutateAsync(proposalId);
      } else if (action === "revision") {
        await requestRevision.mutateAsync(proposalId);
      }
    } catch (err) {
      throw err;
    }
  }

  const activeFilterCount =
    (filters.searchQuery ? 1 : 0) +
    filters.status.length +
    (filters.budgetMin !== null ? 1 : 0) +
    (filters.budgetMax !== null ? 1 : 0) +
    (filters.dateFrom !== null ? 1 : 0) +
    (filters.dateTo !== null ? 1 : 0);

  return (
    <div className="mx-auto mb-10 max-w-7xl px-4">
      {/* Header */}
      <div className="mb-8 pt-6">
        <h1 className="text-3xl font-bold text-text-primary">All Proposals</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Manage proposals across all your opportunities
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="mb-6 flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search by expert name, opportunity, or proposal details..."
            value={filters.searchQuery}
            onChange={(e) =>
              setFilters({ ...filters, searchQuery: e.target.value })
            }
            className="w-full rounded-md border border-border bg-surface-bg pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Filter Toggle (Mobile) */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="inline-flex md:hidden items-center gap-2 rounded-md border border-border px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-bg transition-colors"
        >
          <Filter className="h-4 w-4" />
          {activeFilterCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Sorting (Desktop) */}
        <select
          value={filters.sortBy}
          onChange={(e) =>
            setFilters({
              ...filters,
              sortBy: e.target.value as ProposalFilters["sortBy"],
            })
          }
          className="hidden md:flex rounded-md border border-border bg-surface-bg px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-bg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="recent">Most Recent</option>
          <option value="budget">Highest Budget</option>
          <option value="expert">Expert Name</option>
        </select>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar Filters (Desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-4 rounded-lg border border-border bg-surface-card p-4">
            <FilterPanel filters={filters} setFilters={setFilters} />
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {/* Sorting (Mobile) */}
          <div className="mb-4 md:hidden flex gap-2">
            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  sortBy: e.target.value as ProposalFilters["sortBy"],
                })
              }
              className="flex-1 rounded-md border border-border bg-surface-bg px-3 py-2 text-xs font-medium text-text-primary"
            >
              <option value="recent">Most Recent</option>
              <option value="budget">Highest Budget</option>
              <option value="expert">Expert Name</option>
            </select>
          </div>

          {isLoading && (
            <div className="flex items-center justify-center py-16">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-error/20 bg-error/10 p-6">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-error flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-error">
                    Failed to load proposals
                  </p>
                  <p className="mt-1 text-xs text-error/80">
                    {getApiErrorMessage(error)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {!isLoading && !error && filteredProposals.length === 0 && (
            <div className="rounded-lg border border-dashed border-border p-12 text-center">
              <Briefcase className="mx-auto h-10 w-10 text-text-secondary" />
              <h3 className="mt-4 font-semibold text-text-primary">
                No proposals found
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                {activeFilterCount > 0
                  ? "Try adjusting your filters to find proposals."
                  : "Proposals from experts will appear here once they apply to your opportunities."}
              </p>
            </div>
          )}

          {!isLoading && filteredProposals.length > 0 && (
            <div>
              <p className="mb-4 text-sm text-text-secondary">
                Showing {filteredProposals.length} of {proposals.length}{" "}
                proposals
              </p>
              <div className="space-y-4">
                {filteredProposals.map((proposal: Proposal) => (
                  <ProposalRow
                    key={proposal.id}
                    proposal={proposal}
                    onAction={handleProposalAction}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Panel */}
      {showFilters && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setShowFilters(false)}
          />
          <div className="fixed left-0 top-0 z-50 h-full w-64 overflow-y-auto bg-surface-card p-6 lg:hidden">
            <button
              onClick={() => setShowFilters(false)}
              className="mb-6 inline-flex text-text-secondary hover:text-text-primary"
            >
              <X className="h-5 w-5" />
            </button>
            <FilterPanel filters={filters} setFilters={setFilters} />
          </div>
        </>
      )}
    </div>
  );
}
