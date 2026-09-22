// Mirrors CreateOpportunityDto / Opportunity / UpdateOpportunityDto,
// confirmed from GET /docs-json. Talent Marketplace module.

export type OpportunityType =
  | "full_time"
  | "part_time"
  | "contract"
  | "freelance"
  | "consulting"
  | "research"
  | "masterclass"
  | "corporate_training"
  | "hackathon"
  | "bootcamp"
  | "speaking"
  | "technical_advisory"
  | "mentorship"
  | "grant"
  | "innovation_challenge"
  | "volunteer"
  | "board_appointment";

export type RemoteType = "remote" | "hybrid" | "onsite";

export type IpOwnershipOption =
  | "employer_owns_all"
  | "expert_retains"
  | "shared"
  | "custom";

export type OpportunityStatus = "draft" | "open" | "closed" | "filled";

export type Currency =
  | "USD"
  | "EUR"
  | "GBP"
  | "NGN"
  | "CAD"
  | "AUD"
  | "AED"
  | "INR"
  | "ZAR"
  | "GHS"
  | "KES"
  | "CHF"
  | "JPY"
  | "CNY";

export interface CreateOpportunityPayload {
  // Required
  type: OpportunityType;
  title: string;
  description: string;
  requiredSkills: string[];
  currency: Currency;
  remoteType: RemoteType;
  numberOfExpertsNeeded: number;
  ipOwnershipOption: IpOwnershipOption;

  // Optional
  objectives?: string;
  industry?: string;
  budgetMin?: string;
  budgetMax?: string;
  timeline?: string;
  location?: string;
  experienceRequirement?: string;
  educationRequirement?: string;
  languageRequirements?: string[];
  deadline?: string;
  evaluationCriteria?: string;
}

export type UpdateOpportunityPayload = Partial<CreateOpportunityPayload>;

export interface OpportunityEmployerSummary {
  id: string;
  displayName: string;
  photoUrl: string | null;
}

export interface Opportunity extends CreateOpportunityPayload {
  id: string;
  employerUserId: string;
  employerUser: OpportunityEmployerSummary;
  status: OpportunityStatus;
  createdAt: string;
  updatedAt: string;
}

export type ProposalStatus =
  | "submitted"
  | "shortlisted"
  | "accepted"
  | "rejected"
  | "revision_requested"
  | "withdrawn";

export interface ProposedMilestone {
  title: string;
  description: string;
  amount: string;
  dueDate?: string;
}

export interface ProposalExpertSummary {
  id: string;
  displayName: string;
  photoUrl: string | null;
}

export interface Proposal {
  id: string;
  opportunityId: string;
  opportunity: Opportunity;
  expertUserId: string;
  expertUser: ProposalExpertSummary;
  coverLetter: string;
  technicalApproach: string;
  timeline: string;
  budget: string;
  proposedMilestones: ProposedMilestone[];
  portfolioRefs: string[];
  status: ProposalStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProposalPayload {
  coverLetter: string;
  technicalApproach: string;
  timeline: string;
  budget: string;
  proposedMilestones: ProposedMilestone[];
  portfolioRefs?: string[];
}

export interface VerifyCodePayload {
  code: string;
}
