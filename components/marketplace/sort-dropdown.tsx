"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SortOption {
  value: "relevance" | "rating" | "price-low" | "price-high" | "newest";
  label: string;
}

const SORT_OPTIONS: SortOption[] = [
  { value: "relevance", label: "Most Relevant" },
  { value: "rating", label: "Highest Rated" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
];

interface SortDropdownProps {
  value: string;
  onChange: (value: "relevance" | "rating" | "price-low" | "price-high" | "newest") => void;
}

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel =
    SORT_OPTIONS.find((opt) => opt.value === value)?.label || "Sort";

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-raised transition-colors"
      >
        {selectedLabel}
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-10 mt-2 w-48 rounded-md border border-border bg-surface-card shadow-lg">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={cn(
                "block w-full px-4 py-2.5 text-left text-sm transition-colors first:rounded-t-md last:rounded-b-md",
                value === option.value
                  ? "bg-primary/10 font-medium text-primary"
                  : "text-text-primary hover:bg-surface-raised"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
