// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import { Menu, Loader2 } from "lucide-react";
// import { motion } from "framer-motion";
// import { SearchBar } from "@/components/marketplace/search-bar";
// import { FilterSidebar } from "@/components/marketplace/filter-sidebar";
// import { SortDropdown } from "@/components/marketplace/sort-dropdown";
// import { TutorCard } from "@/components/marketplace/tutor-card";
// import { useTutorSearch } from "@/hooks/useTutorSearch";
// import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";

// // TODO: Replace with real API data once endpoints are available
// const MOCK_TUTORS = [
//   {
//     id: "1",
//     userId: "user1",
//     displayName: "Sarah Chen",
//     headline: "Python & Web Development Expert",
//     bio: "Experienced tutor with 7 years teaching Python, JavaScript, and React to students of all levels.",
//     photoUrl: null,
//     rating: 4.9,
//     reviewCount: 142,
//     hourlyRate: 45,
//     experienceYears: 7,
//     subjects: ["Programming", "Web Development", "Python"],
//     languages: ["English", "Mandarin"],
//     certifications: ["AWS Developer", "Google Cloud Associate"],
//     availability: "flexible",
//     country: "United States",
//     responseTime: "1 hour",
//     successRate: 96,
//     studentsCount: 89,
//     verificationStatus: "verified",
//     badges: ["Top Rated", "Quick Learner"],
//     deliveryMode: ["virtual", "hybrid"],
//   },
//   {
//     id: "2",
//     userId: "user2",
//     displayName: "Marcus Johnson",
//     headline: "Data Science & Machine Learning",
//     bio: "Data scientist with 5 years experience. Specializing in Python, SQL, and machine learning projects.",
//     photoUrl: null,
//     rating: 4.7,
//     reviewCount: 98,
//     hourlyRate: 55,
//     experienceYears: 5,
//     subjects: ["Data Science", "Programming", "Mathematics"],
//     languages: ["English"],
//     certifications: ["Machine Learning Specialization"],
//     availability: "weekdays",
//     country: "United States",
//     responseTime: "2 hours",
//     successRate: 93,
//     studentsCount: 64,
//     verificationStatus: "verified",
//     badges: ["Expert"],
//     deliveryMode: ["virtual"],
//   },
//   {
//     id: "3",
//     userId: "user3",
//     displayName: "Emma Wilson",
//     headline: "English & IELTS Preparation",
//     bio: "Native English speaker helping students prepare for IELTS and improve their communication skills.",
//     photoUrl: null,
//     rating: 4.8,
//     reviewCount: 156,
//     hourlyRate: 35,
//     experienceYears: 6,
//     subjects: ["English", "Business"],
//     languages: ["English", "Spanish", "French"],
//     certifications: ["IELTS Trainer"],
//     availability: "flexible",
//     country: "United Kingdom",
//     responseTime: "30 minutes",
//     successRate: 98,
//     studentsCount: 102,
//     verificationStatus: "verified",
//     badges: ["Top Rated", "Quick Learner"],
//     deliveryMode: ["virtual", "hybrid"],
//   },
//   {
//     id: "4",
//     userId: "user4",
//     displayName: "James Park",
//     headline: "Mathematics Tutor - K-12 & College",
//     bio: "Passionate about making mathematics accessible. Specialized in algebra, calculus, and test prep.",
//     photoUrl: null,
//     rating: 4.6,
//     reviewCount: 87,
//     hourlyRate: 40,
//     experienceYears: 8,
//     subjects: ["Mathematics", "Science"],
//     languages: ["English", "Korean"],
//     certifications: ["SAT Math Specialist"],
//     availability: "flexible",
//     country: "United States",
//     responseTime: "1 hour",
//     successRate: 91,
//     studentsCount: 71,
//     verificationStatus: "verified",
//     badges: ["Expert"],
//     deliveryMode: ["virtual"],
//   },
//   {
//     id: "5",
//     userId: "user5",
//     displayName: "Lisa Rodriguez",
//     headline: "UI/UX Design & Web Development",
//     bio: "Designer and developer with 6 years experience. Teaching Figma, React, and modern web design.",
//     photoUrl: null,
//     rating: 4.9,
//     reviewCount: 112,
//     hourlyRate: 60,
//     experienceYears: 6,
//     subjects: ["Web Development", "Design"],
//     languages: ["English", "Spanish"],
//     certifications: ["Figma Expert", "Certified Web Developer"],
//     availability: "flexible",
//     country: "Spain",
//     responseTime: "1 hour",
//     successRate: 95,
//     studentsCount: 78,
//     verificationStatus: "verified",
//     badges: ["Top Rated"],
//     deliveryMode: ["virtual", "hybrid"],
//   },
//   {
//     id: "6",
//     userId: "user6",
//     displayName: "Ahmed Hassan",
//     headline: "Business & Marketing Strategy",
//     bio: "MBA graduate teaching business fundamentals, marketing, and entrepreneurship to aspiring professionals.",
//     photoUrl: null,
//     rating: 4.7,
//     reviewCount: 76,
//     hourlyRate: 50,
//     experienceYears: 9,
//     subjects: ["Business"],
//     languages: ["English", "Arabic"],
//     certifications: ["MBA", "PMP"],
//     availability: "weekends",
//     country: "Egypt",
//     responseTime: "3 hours",
//     successRate: 92,
//     studentsCount: 54,
//     verificationStatus: "verified",
//     badges: [],
//     deliveryMode: ["virtual"],
//   },
// ];

// export default function LearnerSearchPage() {
//   const searchParams = useSearchParams();
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [params, setParams] = useState<MarketplaceSearchParams>({
//     query: searchParams.get("q") || "",
//     sortBy: "relevance",
//     page: 1,
//     limit: 12,
//   });

//   // TODO: Replace mock data with real API call using useTutorSearch hook
//   // const { data, isLoading, error } = useTutorSearch(params);
//   const isLoading = false;
//   const data = {
//     tutors: MOCK_TUTORS,
//     total: MOCK_TUTORS.length,
//     page: 1,
//     limit: 12,
//     hasMore: false,
//   };

//   const filteredTutors = data.tutors.filter((tutor) => {
//     if (params.query) {
//       const query = params.query.toLowerCase();
//       const matchesQuery =
//         tutor.displayName.toLowerCase().includes(query) ||
//         tutor.headline.toLowerCase().includes(query) ||
//         tutor.subjects.some((s) => s.toLowerCase().includes(query));
//       if (!matchesQuery) return false;
//     }

//     if (params.minRating && tutor.rating < params.minRating) return false;
//     if (params.minPrice && tutor.hourlyRate < params.minPrice) return false;
//     if (params.maxPrice && tutor.hourlyRate > params.maxPrice) return false;

//     if (
//       params.experienceLevel &&
//       params.experienceLevel === "beginner" &&
//       tutor.experienceYears > 3
//     )
//       return false;
//     if (
//       params.experienceLevel &&
//       params.experienceLevel === "intermediate" &&
//       (tutor.experienceYears < 3 || tutor.experienceYears > 7)
//     )
//       return false;
//     if (
//       params.experienceLevel &&
//       params.experienceLevel === "advanced" &&
//       tutor.experienceYears < 7
//     )
//       return false;

//     if (params.availability && tutor.availability !== params.availability)
//       return false;

//     if (params.languages && params.languages.length > 0) {
//       const hasLanguage = params.languages.some((lang) =>
//         tutor.languages.includes(lang)
//       );
//       if (!hasLanguage) return false;
//     }

//     if (params.subjects && params.subjects.length > 0) {
//       const hasSubject = params.subjects.some((subject) =>
//         tutor.subjects.includes(subject)
//       );
//       if (!hasSubject) return false;
//     }

//     return true;
//   });

//   const sortedTutors = [...filteredTutors].sort((a, b) => {
//     switch (params.sortBy) {
//       case "rating":
//         return b.rating - a.rating;
//       case "price-low":
//         return a.hourlyRate - b.hourlyRate;
//       case "price-high":
//         return b.hourlyRate - a.hourlyRate;
//       case "newest":
//         return b.reviewCount - a.reviewCount;
//       case "relevance":
//       default:
//         return 0;
//     }
//   });

//   return (
//     <div className="space-y-6 p-8">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3 }}
//       >
//         <h1 className="text-3xl font-bold text-text-primary">Find a tutor</h1>
//         <p className="mt-2 text-text-secondary">
//           Discover expert tutors ready to help you learn
//         </p>
//       </motion.div>

//       {/* Search and Controls */}
//       <motion.div
//         initial={{ opacity: 0, y: 8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3, delay: 0.1 }}
//         className="space-y-4"
//       >
//         <SearchBar value={params.query} onChange={(query) => setParams({ ...params, query, page: 1 })} />

//         <div className="flex items-center justify-between gap-4">
//           <button
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="flex items-center gap-2 rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-raised transition-colors sm:hidden"
//           >
//             <Menu className="h-4 w-4" />
//             Filters
//           </button>

//           <div className="flex-1 sm:flex-none">
//             <SortDropdown
//               value={params.sortBy}
//               onChange={(sortBy) => setParams({ ...params, sortBy })}
//             />
//           </div>

//           <p className="text-sm text-text-secondary">
//             {sortedTutors.length} tutors found
//           </p>
//         </div>
//       </motion.div>

//       {/* Main Content */}
//       <div className="grid gap-6 lg:grid-cols-4">
//         {/* Sidebar */}
//         <div className="lg:col-span-1">
//           <FilterSidebar
//             params={params}
//             onParamsChange={setParams}
//             isOpen={sidebarOpen}
//             onClose={() => setSidebarOpen(false)}
//           />
//         </div>

//         {/* Tutors Grid */}
//         <div className="lg:col-span-3">
//           {isLoading ? (
//             <div className="flex items-center justify-center py-12">
//               <Loader2 className="h-8 w-8 animate-spin text-primary" />
//             </div>
//           ) : sortedTutors.length === 0 ? (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3 }}
//               className="rounded-lg border border-dashed border-border bg-surface-card p-12 text-center"
//             >
//               <p className="text-lg font-semibold text-text-primary">
//                 No tutors found
//               </p>
//               <p className="mt-2 text-text-secondary">
//                 Try adjusting your search or filters to find more tutors
//               </p>
//             </motion.div>
//           ) : (
//             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//               {sortedTutors.map((tutor, index) => (
//                 <TutorCard
//                   key={tutor.id}
//                   tutor={tutor}
//                   role="learner"
//                   delay={index * 0.05}
//                 />
//               ))}
//             </div>
//           )}

//           {/* Pagination Info */}
//           {data.hasMore && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3, delay: 0.2 }}
//               className="mt-8 text-center"
//             >
//               <button className="rounded-md bg-primary px-6 py-2.5 font-medium text-white hover:bg-primary/90 transition-colors">
//                 Load more tutors
//               </button>
//             </motion.div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Menu, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { SearchBar } from "@/components/marketplace/search-bar";
import { FilterSidebar } from "@/components/marketplace/filter-sidebar";
import { SortDropdown } from "@/components/marketplace/sort-dropdown";
import { TutorCard } from "@/components/marketplace/tutor-card";
import { useTutorSearch } from "@/hooks/useTutorSearch";
import { getMockSearchTutorsResponse } from "@/lib/mock-data/tutors";
import type { MarketplaceSearchParams } from "@/schemas/marketplace-search.schema";

export default function LearnerSearchPage() {
  const searchParams = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [params, setParams] = useState<MarketplaceSearchParams>({
    query: searchParams.get("q") || "",
    sortBy: "relevance",
    page: 1,
    limit: 12,
  });

  // TODO: Replace mock data with real API call using useTutorSearch hook
  // const { data, isLoading, error } = useTutorSearch(params);
  const isLoading = false;
  const mockResponse = getMockSearchTutorsResponse(params.page, params.limit);
  const data = {
    tutors: mockResponse.data.tutors,
    total: mockResponse.data.meta.total,
    page: mockResponse.data.meta.page,
    limit: mockResponse.data.meta.limit,
    hasMore: mockResponse.data.meta.page < mockResponse.data.meta.pages,
  };

  const filteredTutors = data.tutors.filter((tutor) => {
    if (params.query) {
      const query = params.query.toLowerCase();
      const matchesQuery =
        tutor.displayName.toLowerCase().includes(query) ||
        tutor.headline.toLowerCase().includes(query) ||
        tutor.subjects.some((s) => s.toLowerCase().includes(query));
      if (!matchesQuery) return false;
    }

    if (params.minRating && tutor.rating < params.minRating) return false;
    if (params.minPrice && tutor.hourlyRate < params.minPrice) return false;
    if (params.maxPrice && tutor.hourlyRate > params.maxPrice) return false;

    if (
      params.experienceLevel &&
      params.experienceLevel === "beginner" &&
      tutor.experienceYears > 3
    )
      return false;
    if (
      params.experienceLevel &&
      params.experienceLevel === "intermediate" &&
      (tutor.experienceYears < 3 || tutor.experienceYears > 7)
    )
      return false;
    if (
      params.experienceLevel &&
      params.experienceLevel === "advanced" &&
      tutor.experienceYears < 7
    )
      return false;

    if (params.availability && tutor.availability !== params.availability)
      return false;

    if (params.languages && params.languages.length > 0) {
      const hasLanguage = params.languages.some((lang) =>
        tutor.languages.includes(lang)
      );
      if (!hasLanguage) return false;
    }

    if (params.subjects && params.subjects.length > 0) {
      const hasSubject = params.subjects.some((subject) =>
        tutor.subjects.includes(subject)
      );
      if (!hasSubject) return false;
    }

    return true;
  });

  const sortedTutors = [...filteredTutors].sort((a, b) => {
    switch (params.sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "price-low":
        return a.hourlyRate - b.hourlyRate;
      case "price-high":
        return b.hourlyRate - a.hourlyRate;
      case "newest":
        return b.reviewCount - a.reviewCount;
      case "relevance":
      default:
        return 0;
    }
  });

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <SearchBar
              value={params.query}
              onChange={(query) =>
                setParams({ ...params, query, page: 1 })
              }
              placeholder="Search tutors, subjects..."
            />
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden rounded-md border border-border bg-surface-card p-2 hover:bg-surface-bg"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-text-secondary">
            Showing {sortedTutors.length} of {data.total} tutors
          </p>
          <SortDropdown
            value={params.sortBy}
            onChange={(sortBy) =>
              setParams({ ...params, sortBy: sortBy as any })
            }
          />
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className={`space-y-4 lg:block ${
            sidebarOpen ? "block" : "hidden"
          }`}
        >
          <FilterSidebar
            params={params}
            onParamsChange={(newParams) => setParams({ ...params, ...newParams })}
          />
        </motion.div>

        {/* Results */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="flex min-h-96 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : sortedTutors.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-lg border border-border bg-surface-card p-8 text-center"
            >
              <p className="mb-2 text-lg font-semibold text-text-primary">
                No tutors found
              </p>
              <p className="text-text-secondary">
                Try adjusting your search or filters to find more tutors
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedTutors.map((tutor, index) => (
                <TutorCard
                  key={tutor.id}
                  tutor={tutor}
                  role="learner"
                  delay={index * 0.05}
                />
              ))}
            </div>
          )}

          {/* Pagination Info */}
          {sortedTutors.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="mt-8 text-center text-sm text-text-secondary"
            >
              <p>
                Page {params.page} of {Math.ceil(data.total / data.limit)}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

