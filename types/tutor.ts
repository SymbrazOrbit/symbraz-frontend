export interface TutorProfile {
  id: string;
  userId: string;
  displayName: string;
  headline: string;
  bio: string;
  photoUrl: string | null;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  experienceYears: number;
  subjects: string[];
  languages: string[];
  certifications: string[];
  availability: "flexible" | "weekdays" | "weekends";
  country: string;
  responseTime: string;
  successRate: number;
  studentsCount: number;
  verificationStatus: "verified" | "pending" | "unverified";
  badges: string[];
  deliveryMode: ("virtual" | "physical" | "hybrid")[];
}

export interface TutorSearchResponse {
  tutors: TutorProfile[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface TutorDetailProfile extends TutorProfile {
  fullBio?: string;
  education?: string;
  teachingStyle: string;
  successStories: string[];
  industriesServed: string[];
  maxStudentsPerSession: number;
  minSessionDuration: number; // in minutes
}

export interface TutorReview {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerPhotoUrl: string | null;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  helpfulCount: number;
}

export interface TutorReviewsResponse {
  reviews: TutorReview[];
  total: number;
  page: number;
  limit: number;
  averageRating: number;
  ratingBreakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  type: "project" | "certificate" | "publication" | "case-study";
  url: string | null;
  createdAt: string;
}

export interface TutorAvailability {
  date: string;
  slots: {
    time: string;
    available: boolean;
  }[];
}

export interface PricingPackage {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
  discount?: number;
  description?: string;
}