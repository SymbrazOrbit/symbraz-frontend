"use client";

export const dynamic = "force-static";
export const dynamicParams = false;

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, XCircle, ShieldCheck } from "lucide-react";
import {
  useMyKycDocuments,
  useSubmitKycDocument,
  useMyTutorProfile,
} from "@/hooks/useTutorKyc";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  REQUIRED_KYC_DOCUMENT_TYPES,
  type KycDocumentType,
  type TutorKycDocument,
} from "@/types/kyc";

function StatusPill({ status }: { status: TutorKycDocument["status"] | "not_submitted" }) {
  if (status === "verified") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Verified
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2.5 py-1 text-xs font-medium text-warning">
        <Clock className="h-3.5 w-3.5" />
        Under review
      </span>
    );
  }
  if (status === "rejected") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-error/10 px-2.5 py-1 text-xs font-medium text-error">
        <XCircle className="h-3.5 w-3.5" />
        Rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-text-secondary/10 px-2.5 py-1 text-xs font-medium text-text-secondary">
      Not submitted
    </span>
  );
}

function DocumentTypeCard({
  type,
  label,
  description,
  latestSubmission,
}: {
  type: KycDocumentType;
  label: string;
  description: string;
  latestSubmission: TutorKycDocument | undefined;
}) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const submitDoc = useSubmitKycDocument();

  const status = latestSubmission?.status ?? "not_submitted";
  const canSubmit = status === "not_submitted" || status === "rejected";

  async function handleSubmit() {
    setError(null);
    if (!url.trim()) {
      setError("Paste a link to your document first.");
      return;
    }
    try {
      await submitDoc.mutateAsync({ documentType: type, documentUrl: url.trim() });
      setUrl("");
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  return (
    <div className="rounded-lg border border-border bg-surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-text-primary">{label}</h3>
          <p className="mt-1 text-sm text-text-secondary">{description}</p>
        </div>
        <StatusPill status={status} />
      </div>

      {latestSubmission?.status === "rejected" && latestSubmission.rejectionReason && (
        <p className="mt-3 rounded-md bg-error/5 px-3 py-2 text-xs text-error">
          Rejected: {latestSubmission.rejectionReason}
        </p>
      )}

      {latestSubmission && status !== "not_submitted" && (
        <p className="mt-3 text-xs text-text-secondary">
          Last submitted document:{" "}
          <a
            href={latestSubmission.documentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            View link
          </a>
        </p>
      )}

      {canSubmit && (
        <div className="mt-4 space-y-2">
          <Label htmlFor={`doc-${type}`} className="text-xs">
            {status === "rejected" ? "Resubmit document link" : "Document link"}
          </Label>
          <div className="flex gap-2">
            <Input
              id={`doc-${type}`}
              placeholder="https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={submitDoc.isPending}
            >
              {status === "rejected" ? "Resubmit" : "Submit"}
            </Button>
          </div>
          {error && <p className="text-xs text-error">{error}</p>}
        </div>
      )}
    </div>
  );
}

export default function VerificationPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  const { data: documents, isLoading: docsLoading } = useMyKycDocuments();
  const { data: profile, isLoading: profileLoading } = useMyTutorProfile();

  function latestFor(type: KycDocumentType): TutorKycDocument | undefined {
    if (!documents) return undefined;
    return documents
      .filter((d) => d.documentType === type)
      .sort(
        (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      )[0];
  }

  const isFullyVerified = profile?.kycStatus === "verified";

  return (
    <div className="mx-auto max-w-3xl my-8">
      <button
        onClick={() => router.push(`/${role}/dashboard`)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      <div className="mb-8 flex items-start gap-4">
        <div className="rounded-lg bg-primary/10 p-3">
          <ShieldCheck className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            Identity verification
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Submit each document below. Every document must be verified
            before you can publish listings, appear in search, or receive
            payments.
          </p>
        </div>
      </div>

      {!profileLoading && (
        <div
          className={`mb-6 rounded-lg border p-4 text-sm ${
            isFullyVerified
              ? "border-success/30 bg-success/5 text-success"
              : "border-warning/30 bg-warning/5 text-text-primary"
          }`}
        >
          {isFullyVerified
            ? "You're fully verified. You can publish listings and receive payments."
            : "You're not fully verified yet. Submit all four documents below to unlock publishing."}
        </div>
      )}

      {docsLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      ) : (
        <div className="space-y-4">
          {REQUIRED_KYC_DOCUMENT_TYPES.map((docType) => (
            <DocumentTypeCard
              key={docType.value}
              type={docType.value}
              label={docType.label}
              description={docType.description}
              latestSubmission={latestFor(docType.value)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
