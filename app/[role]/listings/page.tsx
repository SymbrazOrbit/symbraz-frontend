"use client";

export const dynamic = "force-static";
export const dynamicParams = false;

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, BookOpen, Pencil } from "lucide-react";
import { useMyListings, usePublishListing, useArchiveListing } from "@/hooks/useServiceListings";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import type { ServiceListing, ListingStatus } from "@/types/service-listing";

function StatusBadge({ status }: { status: ListingStatus }) {
  const styles: Record<ListingStatus, string> = {
    draft: "bg-text-secondary/10 text-text-secondary",
    published: "bg-success/10 text-success",
    archived: "bg-border text-text-secondary",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function ListingCard({ listing, role }: { listing: ServiceListing; role: string }) {
  const publishListing = usePublishListing();
  const archiveListing = useArchiveListing();
  const [cardError, setCardError] = useState<string | null>(null);

  async function handlePublishClick() {
    setCardError(null);
    try {
      await publishListing.mutateAsync(listing.id);
    } catch (err) {
      setCardError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="rounded-lg border border-border bg-surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-text-primary">{listing.title}</h3>
          <p className="mt-1 text-sm text-text-secondary line-clamp-2">
            {listing.shortDescription}
          </p>
        </div>
        <StatusBadge status={listing.status} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-medium text-text-primary">
          {listing.price} {listing.currency}
          <span className="text-text-secondary"> / {listing.pricingModel}</span>
        </span>

        <div className="flex gap-2">
          {listing.status !== "archived" && (
            <Link
              href={`/${role}/listings/${listing.id}/edit`}
              className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-bg"
            >
              <Pencil className="h-3 w-3" />
              Edit
            </Link>
          )}
          {listing.status === "draft" && (
            <Button
              size="sm"
              variant="outline"
              onClick={handlePublishClick}
              disabled={publishListing.isPending}
            >
              Publish
            </Button>
          )}
          {listing.status === "published" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => archiveListing.mutate(listing.id)}
              disabled={archiveListing.isPending}
            >
              Archive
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

export default function MyListingsPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  const { data: listings, isLoading, error } = useMyListings();

  return (
    <div className="mx-auto max-w-5xl mt-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">My Listings</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage the services you offer to learners
          </p>
        </div>

        <Button onClick={() => router.push(`/${role}/listings/new`)}>
          <Plus className="h-4 w-4" />
          Create listing
        </Button>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-error/20 bg-error/5 p-6 text-center">
          <p className="text-sm text-error">Failed to load your listings.</p>
        </div>
      )}

      {!isLoading && !error && listings?.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-text-secondary" />
          <h3 className="mt-4 font-semibold text-text-primary">
            No listings yet
          </h3>
          <p className="mt-1 text-sm text-text-secondary">
            Create your first listing to start getting booked by learners.
          </p>
          <Button
            className="mt-4"
            onClick={() => router.push(`/${role}/listings/new`)}
          >
            <Plus className="h-4 w-4" />
            Create listing
          </Button>
        </div>
      )}

      {!isLoading && listings && listings.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} role={role} />
          ))}
        </div>
      )}
    </div>
  );
}
