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
