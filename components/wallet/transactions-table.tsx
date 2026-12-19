"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Receipt } from "lucide-react";
import { useWalletTransactions } from "@/hooks/useWallet";
import { formatMoney } from "@/lib/money";
import { CURRENCIES } from "@/lib/listing-options";
import { getWalletErrorMessage } from "@/lib/get-error-message";
import {
  TRANSACTION_STATUS_LABELS,
  TRANSACTION_STATUS_STYLES,
  TRANSACTION_TYPE_LABELS,
  getTransactionTypeLabel,
} from "@/lib/wallet-utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { TransactionFilters } from "@/lib/api/wallet";
import type { WalletTransaction } from "@/types/wallet";

const PAGE_SIZE = 25;

interface FilterState {
  type: string;
  status: string;
  currency: string;
  fromDate: string;
  toDate: string;
}

const EMPTY_FILTERS: FilterState = {
  type: "",
  status: "",
  currency: "",
  fromDate: "",
  toDate: "",
};

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function StatusBadge({ status }: { status: WalletTransaction["status"] }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        TRANSACTION_STATUS_STYLES[status] ?? "bg-surface-bg text-text-secondary"
      }`}
    >
      {TRANSACTION_STATUS_LABELS[status] ?? status}
    </span>
  );
}

export function TransactionsTable() {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const apiFilters = useMemo<TransactionFilters>(() => {
    const result: TransactionFilters = {};
    if (filters.type) result.type = filters.type;
    if (filters.status) result.status = filters.status;
    if (filters.currency) result.currency = filters.currency;
    if (filters.fromDate) result.fromDate = filters.fromDate;
    if (filters.toDate) result.toDate = filters.toDate;
    return result;
  }, [filters]);

  const hasFilters = Object.keys(apiFilters).length > 0;
  const { data, isLoading, isError, error, refetch } =
    useWalletTransactions(apiFilters);

  const sorted = useMemo(() => {
    if (!Array.isArray(data)) return [];
    return [...data].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [data]);

  const visible = sorted.slice(0, visibleCount);

  function update(patch: Partial<FilterState>) {
    setFilters((prev) => ({ ...prev, ...patch }));
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <section
      aria-labelledby="transactions-heading"
      className="rounded-lg border border-border bg-surface-card"
    >
      <div className="border-b border-border p-5">
        <h2
          id="transactions-heading"
          className="text-lg font-semibold text-text-primary"
        >
          Transaction history
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Label htmlFor="tx-type">Type</Label>
            <Select
              id="tx-type"
              value={filters.type}
              onChange={(e) => update({ type: e.target.value })}
            >
              <option value="">All types</option>
              {Object.entries(TRANSACTION_TYPE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="tx-status">Status</Label>
            <Select
              id="tx-status"
              value={filters.status}
              onChange={(e) => update({ status: e.target.value })}
            >
              <option value="">All statuses</option>
              {Object.entries(TRANSACTION_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="tx-currency">Currency</Label>
            <Select
              id="tx-currency"
              value={filters.currency}
              onChange={(e) => update({ currency: e.target.value })}
            >
              <option value="">All currencies</option>
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="tx-from">From</Label>
            <Input
              id="tx-from"
              type="date"
              value={filters.fromDate}
              max={filters.toDate || undefined}
              onChange={(e) => update({ fromDate: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="tx-to">To</Label>
            <Input
              id="tx-to"
              type="date"
              value={filters.toDate}
              min={filters.fromDate || undefined}
              onChange={(e) => update({ toDate: e.target.value })}
            />
          </div>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={() => update(EMPTY_FILTERS)}
            className="mt-3 text-xs font-medium text-primary hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3 p-5" aria-busy="true" aria-label="Loading transactions">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-10 animate-pulse rounded-md bg-surface-bg" />
          ))}
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="m-5 flex flex-col gap-3 rounded-lg border border-error/30 bg-error/5 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" />
            <p className="text-sm text-error">
              {getWalletErrorMessage(error, "load")}
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      ) : sorted.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-12 text-center">
          <div className="mb-3 rounded-lg bg-primary/10 p-3">
            <Receipt className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-base font-semibold text-text-primary">
            {hasFilters ? "No transactions match your filters" : "No transactions yet"}
          </h3>
          <p className="mt-1 max-w-sm text-sm text-text-secondary">
            {hasFilters
              ? "Try changing or clearing the filters."
              : "Deposits, escrow activity and payouts will appear here."}
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-text-secondary">
                  <th scope="col" className="px-5 py-3 font-medium">Date</th>
                  <th scope="col" className="px-3 py-3 font-medium">Type</th>
                  <th scope="col" className="px-3 py-3 font-medium">Status</th>
                  <th scope="col" className="px-3 py-3 text-right font-medium">Amount</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">Balance after</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((tx) => (
                  <tr key={tx.id} className="border-b border-border last:border-0">
                    <td className="whitespace-nowrap px-5 py-3 text-text-secondary">
                      {formatDateTime(tx.createdAt)}
                    </td>
                    <td className="px-3 py-3">
                      <p className="font-medium text-text-primary">
                        {getTransactionTypeLabel(tx.type)}
                      </p>
                      {tx.description && (
                        <p className="text-xs text-text-secondary">{tx.description}</p>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-right font-medium text-text-primary">
                      {formatMoney(tx.amount, tx.currency)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right text-text-secondary">
                      {formatMoney(tx.balanceAfter, tx.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 p-4 sm:flex-row">
            <p className="text-xs text-text-secondary">
              Showing {visible.length} of {sorted.length}
            </p>
            {visible.length < sorted.length && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Show more
              </Button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
