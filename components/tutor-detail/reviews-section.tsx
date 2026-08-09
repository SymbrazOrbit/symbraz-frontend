"use client";

import { motion } from "framer-motion";
import { Star, Loader2 } from "lucide-react";
import { useState } from "react";
import type { TutorReviewsResponse } from "@/types/tutor";
import { cn } from "@/lib/utils";

interface TutorReviewsProps {
  data: TutorReviewsResponse | undefined;
  isLoading?: boolean;
  onSortChange?: (sort: "recent" | "highest" | "helpful") => void;
  delay?: number;
}

export function TutorReviews({
  data,
  isLoading = false,
  onSortChange,
  delay = 0.3,
}: TutorReviewsProps) {
  const [sortBy, setSortBy] = useState<"recent" | "highest" | "helpful">("recent");

  const handleSortChange = (newSort: "recent" | "highest" | "helpful") => {
    setSortBy(newSort);
    onSortChange?.(newSort);
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay }}
        className="rounded-lg border border-border bg-surface-card p-6"
      >
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </motion.div>
    );
  }

  const reviews = data?.reviews || [];
  const ratingBreakdown = data?.ratingBreakdown || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6 rounded-lg border border-border bg-surface-card p-6"
    >
      <h2 className="text-xl font-semibold text-text-primary">Reviews</h2>

      {/* Rating Summary */}
      {data && (
        <div className="rounded-md bg-primary/5 border border-primary/20 p-6">
          <div className="mb-4">
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-text-primary">
                {data.averageRating.toFixed(1)}
              </span>
              <span className="text-text-secondary">
                out of 5 ({data.total} reviews)
              </span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i <= Math.round(data.averageRating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-border"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Rating Breakdown */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-2">
                <span className="text-xs w-8 text-text-secondary">{rating}★</span>
                <div className="h-2 w-24 rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width: `${((ratingBreakdown[rating as keyof typeof ratingBreakdown] || 0) / data.total) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs text-text-secondary">
                  {ratingBreakdown[rating as keyof typeof ratingBreakdown] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sort Controls */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-text-secondary">Sort by:</span>
        <div className="flex gap-2">
          {["recent", "highest", "helpful"].map((sort) => (
            <button
              key={sort}
              onClick={() => handleSortChange(sort as any)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-colors capitalize",
                sortBy === sort
                  ? "bg-primary text-white"
                  : "bg-surface-bg text-text-primary hover:bg-border"
              )}
            >
              {sort}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-text-secondary">No reviews yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + index * 0.05 }}
              className="border-b border-border pb-4 last:border-b-0"
            >
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 shrink-0 flex items-center justify-center">
                  {review.reviewerPhotoUrl ? (
                    <img
                      src={review.reviewerPhotoUrl}
                      alt={review.reviewerName}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-xs font-semibold text-primary">
                      {review.reviewerName.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-medium text-text-primary">
                      {review.reviewerName}
                    </p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-3.5 w-3.5",
                            i <= review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-border"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  {review.title && (
                    <p className="text-sm font-medium text-text-primary mb-1">
                      {review.title}
                    </p>
                  )}
                  <p className="text-sm text-text-secondary mb-2">
                    {review.comment}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-text-secondary">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                    <button className="text-xs text-primary hover:underline">
                      Helpful ({review.helpfulCount})
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Load More */}
      {data && data.total > reviews.length && (
        <div className="text-center pt-4">
          <button className="text-sm font-medium text-primary hover:underline">
            Load more reviews
          </button>
        </div>
      )}
    </motion.div>
  );
}
