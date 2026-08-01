"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Modal — minimal dependency-free dialog. Swap the portal/focus-trap
 * internals for Radix's Dialog primitive if the project adopts shadcn/ui
 * wholesale; the visual language (surface-raised, rounded-lg, shadow-raised)
 * stays the same either way.
 */
export function Modal({ open, onClose, title, description, children, className }: ModalProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "w-full max-w-md rounded-lg bg-surface-raised p-6 shadow-raised",
          className
        )}
      >
        <h2 id="modal-title" className="text-lg font-semibold text-text-primary">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-text-secondary">{description}</p>
        )}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>,
    document.body
  );
}
