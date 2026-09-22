// "use client";

// import { useState, useMemo } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   Plus,
//   Briefcase,
//   Users,
//   Pencil,
//   ArrowRight,
//   DollarSign,
//   Calendar,
//   Search,
//   X,
//   ChevronDown,
// } from "lucide-react";
// import { useQuery } from "@tanstack/react-query";
// import {
//   useMyOpportunities,
//   usePublishOpportunity,
//   useCloseOpportunity,
// } from "@/hooks/useOpportunities";
// import { searchOpportunities } from "@/lib/api/opportunities";
// import { getApiErrorMessage } from "@/lib/get-api-error-message";
// import { Button } from "@/components/ui/button";
// import type { Opportunity, OpportunityStatus } from "@/types/opportunity";

// // ============================================================================
// // TYPES
// // ============================================================================

// interface TutorFilters {
//   searchQuery: string;
//   type: string[];
//   budgetMin: number | null;
//   budgetMax: number | null;
//   remoteType: string[];
//   location: string[];
//   experienceLevel: string[];
//   sortBy: "recent" | "budget" | "deadline";
// }

// // ============================================================================
// // STATUS BADGE
// // ============================================================================

// function StatusBadge({ status }: { status: OpportunityStatus }) {
//   const styles: Record<OpportunityStatus, string> = {
//     draft: "bg-text-secondary/10 text-text-secondary",
//     open: "bg-success/10 text-success",
//     closed: "bg-border text-text-secondary",
//     filled: "bg-primary/10 text-primary",
//   };

//   return (
//     <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}>
//       {status}
//     </span>
//   );
// }

// // ============================================================================
// // TUTOR: Browse Opportunities (Read-Only)
// // ============================================================================

// function TutorOpportunityCard({ opportunity, role }: { opportunity: Opportunity; role: string }) {
//   const budgetRange =
//     opportunity.budgetMin && opportunity.budgetMax
//       ? `${opportunity.currency} ${opportunity.budgetMin} - ${opportunity.budgetMax}`
//       : opportunity.budgetMin
//       ? `${opportunity.currency} ${opportunity.budgetMin}+`
//       : null;

//   const deadline = opportunity.deadline ? new Date(opportunity.deadline).toLocaleDateString() : null;

//   return (
//     <div className="rounded-lg border border-border bg-surface-card p-5 hover:border-primary/50 transition-colors">
//       <div className="flex items-start justify-between gap-3 mb-3">
//         <div className="flex-1">
//           <h3 className="font-semibold text-text-primary">{opportunity.title}</h3>
//           <p className="mt-1 text-sm text-text-secondary">
//             {opportunity.employerUser?.displayName || "Unknown Employer"}
//           </p>
//         </div>
//       </div>

//       <p className="text-sm text-text-primary line-clamp-2 mb-4">{opportunity.description}</p>

//       <div className="space-y-2 mb-4 text-sm text-text-secondary">
//         {budgetRange && (
//           <div className="flex items-center gap-2">
//             <DollarSign className="h-4 w-4" />
//             {budgetRange}
//           </div>
//         )}
//         {deadline && (
//           <div className="flex items-center gap-2">
//             <Calendar className="h-4 w-4" />
//             Deadline: {deadline}
//           </div>
//         )}
//         <div className="flex items-center gap-2">
//           <Briefcase className="h-4 w-4" />
//           {opportunity.type.replace("_", " ")}
//         </div>
//       </div>

//       <Link
//         href={`/${role}/opportunities/${opportunity.id}`}
//         className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
//       >
//         View Details
//         <ArrowRight className="h-4 w-4" />
//       </Link>
//     </div>
//   );
// }

// // ============================================================================
// // EMPLOYER: Manage Opportunities
// // ============================================================================

// function EmployerOpportunityCard({ opportunity, role }: { opportunity: Opportunity; role: string }) {
//   const publishOpportunity = usePublishOpportunity();
//   const closeOpportunity = useCloseOpportunity();
//   const [cardError, setCardError] = useState<string | null>(null);

//   async function handlePublishClick() {
//     setCardError(null);
//     try {
//       await publishOpportunity.mutateAsync(opportunity.id);
//     } catch (err) {
//       setCardError(getApiErrorMessage(err));
//     }
//   }

//   async function handleCloseClick() {
//     setCardError(null);
//     try {
//       await closeOpportunity.mutateAsync(opportunity.id);
//     } catch (err) {
//       setCardError(getApiErrorMessage(err));
//     }
//   }

//   return (
//     <div className="rounded-lg border border-border bg-surface-card p-5">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <h3 className="font-semibold text-text-primary">{opportunity.title}</h3>
//           <p className="mt-1 text-sm text-text-secondary line-clamp-2">{opportunity.description}</p>
//         </div>
//         <StatusBadge status={opportunity.status} />
//       </div>

//       <div className="mt-4 flex items-center justify-between">
//         <span className="text-sm text-text-secondary">
//           {opportunity.numberOfExpertsNeeded} expert
//           {opportunity.numberOfExpertsNeeded > 1 ? "s" : ""} needed
//         </span>

//         <div className="flex gap-2 flex-wrap">
//           {opportunity.status !== "closed" && (
//             <Link
//               href={`/${role}/opportunities/${opportunity.id}/edit`}
//               className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-bg"
//             >
//               <Pencil className="h-3 w-3" />
//               Edit
//             </Link>
//           )}

//           <Link
//             href={`/${role}/opportunities/${opportunity.id}/proposals`}
//             className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-bg"
//           >
//             <Users className="h-3 w-3" />
//             Proposals
//           </Link>

//           {opportunity.status === "draft" && (
//             <Button
//               size="sm"
//               variant="outline"
//               onClick={handlePublishClick}
//               disabled={publishOpportunity.isPending}
//             >
//               Publish
//             </Button>
//           )}

//           {opportunity.status === "open" && (
//             <Button
//               size="sm"
//               variant="ghost"
//               onClick={handleCloseClick}
//               disabled={closeOpportunity.isPending}
//             >
//               Close
//             </Button>
//           )}
//         </div>
//       </div>

//       {cardError && (
//         <p className="mt-3 rounded-md bg-error/10 px-3 py-2 text-xs text-error">{cardError}</p>
//       )}
//     </div>
//   );
// }

// // ============================================================================
// // DESKTOP FILTER SIDEBAR (No Fixed Positioning)
// // ============================================================================

// function DesktopFilterPanel({
//   filters,
//   setFilters,
// }: {
//   filters: TutorFilters;
//   setFilters: (f: TutorFilters) => void;
// }) {
//   const opportunityTypes = ["full_time", "part_time", "contract", "freelance", "consulting", "mentorship"];
//   const remoteTypes = ["fully_remote", "hybrid", "on_site"];
//   const experienceLevels = ["junior", "mid", "senior"];
//   const countries = ["United States", "Canada", "United Kingdom", "Nigeria", "Kenya", "India", "Australia"];

//   const toggleArrayFilter = (key: keyof TutorFilters, value: string) => {
//     const current = filters[key] as string[];
//     if (current.includes(value)) {
//       setFilters({ ...filters, [key]: current.filter((v) => v !== value) });
//     } else {
//       setFilters({ ...filters, [key]: [...current, value] });
//     }
//   };

//   const hasActiveFilters =
//     filters.searchQuery ||
//     filters.type.length > 0 ||
//     filters.budgetMin !== null ||
//     filters.budgetMax !== null ||
//     filters.remoteType.length > 0 ||
//     filters.location.length > 0 ||
//     filters.experienceLevel.length > 0;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h3 className="mb-4 font-semibold text-text-primary">Filters</h3>

//         {hasActiveFilters && (
//           <button
//             onClick={() =>
//               setFilters({
//                 searchQuery: "",
//                 type: [],
//                 budgetMin: null,
//                 budgetMax: null,
//                 remoteType: [],
//                 location: [],
//                 experienceLevel: [],
//                 sortBy: "recent",
//               })
//             }
//             className="mb-4 text-xs font-medium text-primary hover:text-primary-dark"
//           >
//             Clear all filters
//           </button>
//         )}
//       </div>

//       {/* Opportunity Type */}
//       <div>
//         <h4 className="mb-3 text-sm font-medium text-text-primary">Type</h4>
//         <div className="space-y-2">
//           {opportunityTypes.map((type) => (
//             <label key={type} className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.type.includes(type)}
//                 onChange={() => toggleArrayFilter("type", type)}
//                 className="h-4 w-4 rounded border-border"
//               />
//               <span className="text-sm text-text-secondary">
//                 {type.replace("_", " ").charAt(0).toUpperCase() + type.replace("_", " ").slice(1)}
//               </span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Remote Type */}
//       <div>
//         <h4 className="mb-3 text-sm font-medium text-text-primary">Remote Type</h4>
//         <div className="space-y-2">
//           {remoteTypes.map((type) => (
//             <label key={type} className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.remoteType.includes(type)}
//                 onChange={() => toggleArrayFilter("remoteType", type)}
//                 className="h-4 w-4 rounded border-border"
//               />
//               <span className="text-sm text-text-secondary">
//                 {type === "fully_remote"
//                   ? "Fully Remote"
//                   : type === "on_site"
//                   ? "On-site"
//                   : "Hybrid"}
//               </span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Budget Range */}
//       <div>
//         <h4 className="mb-3 text-sm font-medium text-text-primary">Budget Range</h4>
//         <div className="space-y-2">
//           <input
//             type="number"
//             placeholder="Min budget"
//             value={filters.budgetMin ?? ""}
//             onChange={(e) =>
//               setFilters({
//                 ...filters,
//                 budgetMin: e.target.value ? parseInt(e.target.value) : null,
//               })
//             }
//             className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary"
//           />
//           <input
//             type="number"
//             placeholder="Max budget"
//             value={filters.budgetMax ?? ""}
//             onChange={(e) =>
//               setFilters({
//                 ...filters,
//                 budgetMax: e.target.value ? parseInt(e.target.value) : null,
//               })
//             }
//             className="w-full rounded-md border border-border bg-surface-bg px-3 py-2 text-sm text-text-primary placeholder-text-secondary"
//           />
//         </div>
//       </div>

//       {/* Location */}
//       <div>
//         <h4 className="mb-3 text-sm font-medium text-text-primary">Location</h4>
//         <div className="space-y-2">
//           {countries.map((country) => (
//             <label key={country} className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.location.includes(country)}
//                 onChange={() => toggleArrayFilter("location", country)}
//                 className="h-4 w-4 rounded border-border"
//               />
//               <span className="text-sm text-text-secondary">{country}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Experience Level */}
//       <div>
//         <h4 className="mb-3 text-sm font-medium text-text-primary">Experience Level</h4>
//         <div className="space-y-2">
//           {experienceLevels.map((level) => (
//             <label key={level} className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.experienceLevel.includes(level)}
//                 onChange={() => toggleArrayFilter("experienceLevel", level)}
//                 className="h-4 w-4 rounded border-border"
//               />
//               <span className="text-sm text-text-secondary">
//                 {level.charAt(0).toUpperCase() + level.slice(1)}
//               </span>
//             </label>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ============================================================================
// // MOBILE FILTER DRAWER
// // ============================================================================

// function MobileFilterPanel({
//   filters,
//   setFilters,
//   isOpen,
//   onClose,
// }: {
//   filters: TutorFilters;
//   setFilters: (f: TutorFilters) => void;
//   isOpen: boolean;
//   onClose: () => void;
// }) {
//   if (!isOpen) return null;

//   return (
//     <>
//       {/* Overlay */}
//       <div
//         className="fixed inset-0 z-40 bg-black/50"
//         onClick={onClose}
//       />

//       {/* Drawer */}
//       <div className="fixed left-0 top-0 z-50 h-full w-64 overflow-y-auto bg-surface-card p-6">
//         <button
//           onClick={onClose}
//           className="mb-6 inline-flex text-text-secondary hover:text-text-primary"
//         >
//           <X className="h-5 w-5" />
//         </button>

//         <DesktopFilterPanel filters={filters} setFilters={setFilters} />
//       </div>
//     </>
//   );
// }

// // ============================================================================
// // PAGE COMPONENT
// // ============================================================================

// export default function OpportunitiesPage() {
//   const params = useParams();
//   const router = useRouter();
//   const role = params.role as string;

//   const [showFilters, setShowFilters] = useState(false);
//   const [filters, setFilters] = useState<TutorFilters>({
//     searchQuery: "",
//     type: [],
//     budgetMin: null,
//     budgetMax: null,
//     remoteType: [],
//     location: [],
//     experienceLevel: [],
//     sortBy: "recent",
//   });

//   // Tutor: Fetch all open opportunities
//   const tutorQuery = useQuery({
//     queryKey: ["opportunities-browse"],
//     queryFn: () => searchOpportunities({ status: "open" }),
//     enabled: role === "tutor",
//   });

//   // Employer: Fetch their own opportunities
//   const employerQuery = useMyOpportunities();

//   const isTutor = role === "tutor";
//   const { data: opportunities, isLoading, error } = isTutor ? tutorQuery : employerQuery;

//   // Filter and sort opportunities (for tutors only)
//   const filteredOpportunities = useMemo(() => {
//     if (!isTutor || !opportunities) return opportunities || [];

//     let results = opportunities;

//     // Search
//     if (filters.searchQuery) {
//       const query = filters.searchQuery.toLowerCase();
//       results = results.filter(
//         (opp) =>
//           opp.title.toLowerCase().includes(query) ||
//           opp.description.toLowerCase().includes(query) ||
//           (opp.requiredSkills && Array.isArray(opp.requiredSkills) && 
//             opp.requiredSkills.some((s: string) => s.toLowerCase().includes(query)))
//       );
//     }

//     // Type filter
//     if (filters.type.length > 0) {
//       results = results.filter((opp) => filters.type.includes(opp.type));
//     }

//     // Budget filter - convert strings to numbers
//     if (filters.budgetMin !== null) {
//       results = results.filter((opp) => {
//         const oppMax = typeof opp.budgetMax === "string" ? parseInt(opp.budgetMax) : (opp.budgetMax || 0);
//         return oppMax >= filters.budgetMin!;
//       });
//     }
//     if (filters.budgetMax !== null) {
//       results = results.filter((opp) => {
//         const oppMin = typeof opp.budgetMin === "string" ? parseInt(opp.budgetMin) : (opp.budgetMin || 0);
//         return oppMin <= filters.budgetMax!;
//       });
//     }

//     // Remote type filter
//     if (filters.remoteType.length > 0) {
//       results = results.filter((opp) => opp.remoteType && filters.remoteType.includes(opp.remoteType));
//     }

//     // Location filter
//     if (filters.location.length > 0) {
//       results = results.filter((opp) => opp.location && filters.location.includes(opp.location));
//     }

//     // Sorting
//     if (filters.sortBy === "budget") {
//       results = [...results].sort((a, b) => {
//         const aMax = typeof a.budgetMax === "string" ? parseInt(a.budgetMax) : (a.budgetMax || 0);
//         const bMax = typeof b.budgetMax === "string" ? parseInt(b.budgetMax) : (b.budgetMax || 0);
//         return bMax - aMax;
//       });
//     } else if (filters.sortBy === "deadline") {
//       results = [...results].sort((a, b) => {
//         const dateA = a.deadline ? new Date(a.deadline).getTime() : Infinity;
//         const dateB = b.deadline ? new Date(b.deadline).getTime() : Infinity;
//         return dateA - dateB;
//       });
//     } else {
//       // Recent (default)
//       results = [...results].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
//     }

//     return results;
//   }, [opportunities, filters, isTutor]);

//   const activeFilterCount =
//     filters.type.length +
//     filters.remoteType.length +
//     filters.location.length +
//     filters.experienceLevel.length +
//     (filters.budgetMin !== null ? 1 : 0) +
//     (filters.budgetMax !== null ? 1 : 0) +
//     (filters.searchQuery ? 1 : 0);

//   return (
//     <div className="mx-auto mb-10 max-w-7xl px-4">
//       {/* Header */}
//       <div className="mb-6 flex items-center justify-between pt-6">
//         <div>
//           {isTutor ? (
//             <>
//               <h1 className="text-2xl font-bold text-text-primary">Browse Opportunities</h1>
//               <p className="mt-1 text-sm text-text-secondary">
//                 Find and apply for available consulting opportunities
//               </p>
//             </>
//           ) : (
//             <>
//               <h1 className="text-2xl font-bold text-text-primary">My Opportunities</h1>
//               <p className="mt-1 text-sm text-text-secondary">
//                 Manage the roles and projects you&apos;re hiring for
//               </p>
//             </>
//           )}
//         </div>

//         {!isTutor && (
//           <Button onClick={() => router.push(`/${role}/opportunities/new`)}>
//             <Plus className="h-4 w-4" />
//             Post opportunity
//           </Button>
//         )}
//       </div>

//       {/* Search Bar (Tutor Only) */}
//       {isTutor && (
//         <div className="mb-6 flex gap-3">
//           <div className="flex-1 relative">
//             <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
//             <input
//               type="text"
//               placeholder="Search by title, skills, company..."
//               value={filters.searchQuery}
//               onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
//               className="w-full rounded-md border border-border bg-surface-bg pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
//             />
//           </div>

//           {/* Filter Toggle (Mobile) */}
//           <button
//             onClick={() => setShowFilters(!showFilters)}
//             className="inline-flex md:hidden items-center gap-2 rounded-md border border-border px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-bg transition-colors"
//           >
//             <ChevronDown className="h-4 w-4" />
//             {activeFilterCount > 0 && (
//               <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white font-bold">
//                 {activeFilterCount}
//               </span>
//             )}
//           </button>

//           {/* Sorting (Desktop) */}
//           <select
//             value={filters.sortBy}
//             onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as TutorFilters["sortBy"] })}
//             className="hidden md:flex rounded-md border border-border bg-surface-bg px-3 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-bg focus:outline-none focus:ring-2 focus:ring-primary"
//           >
//             <option value="recent">Most Recent</option>
//             <option value="budget">Highest Budget</option>
//             <option value="deadline">Deadline Soon</option>
//           </select>
//         </div>
//       )}

//       {/* Main Content */}
//       <div className="grid gap-6 lg:grid-cols-4">
//         {/* Sidebar Filters (Tutor Only, Desktop) */}
//         {isTutor && (
//           <div className="hidden lg:block">
//             <div className="sticky top-4 rounded-lg border border-border bg-surface-card p-4">
//               <DesktopFilterPanel
//                 filters={filters}
//                 setFilters={setFilters}
//               />
//             </div>
//           </div>
//         )}

//         {/* Results */}
//         <div className={isTutor ? "lg:col-span-3" : ""}>
//           {/* Sorting (Mobile) */}
//           {isTutor && (
//             <div className="mb-4 md:hidden flex gap-2">
//               <select
//                 value={filters.sortBy}
//                 onChange={(e) =>
//                   setFilters({ ...filters, sortBy: e.target.value as TutorFilters["sortBy"] })
//                 }
//                 className="flex-1 rounded-md border border-border bg-surface-bg px-3 py-2 text-xs font-medium text-text-primary"
//               >
//                 <option value="recent">Most Recent</option>
//                 <option value="budget">Highest Budget</option>
//                 <option value="deadline">Deadline Soon</option>
//               </select>
//             </div>
//           )}

//           {isLoading && (
//             <div className="flex items-center justify-center py-16">
//               <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
//             </div>
//           )}

//           {error && (
//             <div className="rounded-lg border border-error/20 bg-error/5 p-6 text-center">
//               <p className="text-sm text-error">
//                 {isTutor ? "Failed to load opportunities." : "Failed to load your opportunities."}
//               </p>
//             </div>
//           )}

//           {!isLoading && !error && (isTutor ? filteredOpportunities : opportunities)?.length === 0 && (
//             <div className="rounded-lg border border-dashed border-border p-12 text-center">
//               <Briefcase className="mx-auto h-10 w-10 text-text-secondary" />
//               <h3 className="mt-4 font-semibold text-text-primary">
//                 {isTutor ? "No opportunities match your filters" : "No opportunities yet"}
//               </h3>
//               <p className="mt-1 text-sm text-text-secondary">
//                 {isTutor
//                   ? "Try adjusting your search or filters to find more opportunities."
//                   : "Post your first opportunity to start receiving proposals from experts."}
//               </p>
//               {!isTutor && (
//                 <Button
//                   className="mt-4"
//                   onClick={() => router.push(`/${role}/opportunities/new`)}
//                 >
//                   <Plus className="h-4 w-4" />
//                   Post opportunity
//                 </Button>
//               )}
//             </div>
//           )}

//           {!isLoading &&
//             (isTutor ? filteredOpportunities : opportunities) &&
//             (isTutor ? filteredOpportunities : opportunities)!.length > 0 && (
//               <div>
//                 {isTutor && (
//                   <p className="mb-4 text-sm text-text-secondary">
//                     Showing {(isTutor ? filteredOpportunities : opportunities)!.length} of{" "}
//                     {opportunities!.length} opportunities
//                   </p>
//                 )}
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   {(isTutor ? filteredOpportunities : opportunities)!.map((opp) =>
//                     isTutor ? (
//                       <TutorOpportunityCard key={opp.id} opportunity={opp} role={role} />
//                     ) : (
//                       <EmployerOpportunityCard key={opp.id} opportunity={opp} role={role} />
//                     )
//                   )}
//                 </div>
//               </div>
//             )}
//         </div>
//       </div>

//       {/* Mobile Filter Panel */}
//       {isTutor && (
//         <MobileFilterPanel
//           filters={filters}
//           setFilters={setFilters}
//           isOpen={showFilters}
//           onClose={() => setShowFilters(false)}
//         />
//       )}
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Briefcase,
  Users,
  Pencil,
  ArrowRight,
  DollarSign,
  Calendar,
  AlertCircle,
  Eye,
} from "lucide-react";
import { useMyOpportunities, usePublishOpportunity, useCloseOpportunity } from "@/hooks/useOpportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import type { Opportunity, OpportunityStatus } from "@/types/opportunity";

// ============================================================================
// STATUS BADGE
// ============================================================================

function StatusBadge({ status }: { status: OpportunityStatus }) {
  const styles: Record<OpportunityStatus, string> = {
    draft: "bg-text-secondary/10 text-text-secondary",
    open: "bg-success/10 text-success",
    closed: "bg-border text-text-secondary",
    filled: "bg-primary/10 text-primary",
  };

  const labels: Record<OpportunityStatus, string> = {
    draft: "Draft",
    open: "Open",
    closed: "Closed",
    filled: "Filled",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

// ============================================================================
// OPPORTUNITY CARD - EMPLOYER ONLY
// ============================================================================

function EmployerOpportunityCard({ opportunity, role }: { opportunity: Opportunity; role: string }) {
  const publishOpportunity = usePublishOpportunity();
  const closeOpportunity = useCloseOpportunity();
  const [cardError, setCardError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handlePublishClick() {
    setCardError(null);
    setIsLoading(true);
    try {
      await publishOpportunity.mutateAsync(opportunity.id);
    } catch (err) {
      setCardError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCloseClick() {
    setCardError(null);
    setIsLoading(true);
    try {
      await closeOpportunity.mutateAsync(opportunity.id);
    } catch (err) {
      setCardError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  const budgetDisplay =
    opportunity.budgetMin && opportunity.budgetMax
      ? `${opportunity.currency} ${parseInt(opportunity.budgetMin).toLocaleString()} - ${parseInt(opportunity.budgetMax).toLocaleString()}`
      : opportunity.budgetMin
      ? `${opportunity.currency} ${parseInt(opportunity.budgetMin).toLocaleString()}+`
      : null;

  const deadline = opportunity.deadline ? new Date(opportunity.deadline).toLocaleDateString() : null;

  return (
    <div className="rounded-lg border border-border bg-surface-card p-6 hover:border-primary/30 transition-colors">
      {/* Header: Title + Status */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary text-lg truncate">{opportunity.title}</h3>
          <p className="mt-1.5 text-sm text-text-secondary line-clamp-2">{opportunity.description}</p>
        </div>
        <StatusBadge status={opportunity.status} />
      </div>

      {/* Meta Info */}
      <div className="mt-4 space-y-2 text-sm text-text-secondary">
        {budgetDisplay && (
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 flex-shrink-0" />
            <span>{budgetDisplay}</span>
          </div>
        )}
        {deadline && (
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span>Deadline: {deadline}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 flex-shrink-0" />
          <span>
            {opportunity.numberOfExpertsNeeded} expert{opportunity.numberOfExpertsNeeded > 1 ? "s" : ""} needed
          </span>
        </div>
      </div>

      {/* Error Message */}
      {cardError && (
        <div className="mt-3 rounded-md border border-error/20 bg-error/10 px-3 py-2">
          <p className="text-xs text-error font-medium">{cardError}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {/* Edit */}
        {opportunity.status !== "closed" && (
          <Link
            href={`/${role}/opportunities/${opportunity.id}/edit`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-bg"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Link>
        )}

        {/* View Proposals */}
        <Link
          href={`/${role}/opportunities/${opportunity.id}/proposals`}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-bg"
        >
          <Users className="h-3.5 w-3.5" />
          Proposals
        </Link>

        {/* Publish (Draft only) */}
        {opportunity.status === "draft" && (
          <Button
            size="sm"
            variant="outline"
            onClick={handlePublishClick}
            disabled={isLoading || publishOpportunity.isPending}
            className="text-xs"
          >
            Publish
          </Button>
        )}

        {/* Close (Open only) */}
        {opportunity.status === "open" && (
          <Button
            size="sm"
            variant="outline"
            onClick={handleCloseClick}
            disabled={isLoading || closeOpportunity.isPending}
            className="text-xs"
          >
            Close
          </Button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// OPPORTUNITY CARD - TUTOR VIEW (Browse Only)
// ============================================================================

function TutorOpportunityCard({ opportunity, role }: { opportunity: Opportunity; role: string }) {
  const budgetRange =
    opportunity.budgetMin && opportunity.budgetMax
      ? `${opportunity.currency} ${parseInt(opportunity.budgetMin).toLocaleString()} - ${parseInt(opportunity.budgetMax).toLocaleString()}`
      : opportunity.budgetMin
      ? `${opportunity.currency} ${parseInt(opportunity.budgetMin).toLocaleString()}+`
      : null;

  const deadline = opportunity.deadline ? new Date(opportunity.deadline).toLocaleDateString() : null;

  return (
    <div className="rounded-lg border border-border bg-surface-card p-5 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{opportunity.title}</h3>
          <p className="mt-1 text-sm text-text-secondary">
            {opportunity.employerUser?.displayName || "Unknown Employer"}
          </p>
        </div>
      </div>

      <p className="text-sm text-text-primary line-clamp-2 mb-4">{opportunity.description}</p>

      <div className="space-y-2 mb-4 text-sm text-text-secondary">
        {budgetRange && (
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            {budgetRange}
          </div>
        )}
        {deadline && (
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Deadline: {deadline}
          </div>
        )}
      </div>

      <Link
        href={`/${role}/opportunities/${opportunity.id}`}
        className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
      >
        View Details
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

// ============================================================================
// EMPTY STATE
// ============================================================================

function EmptyState({ role }: { role: string }) {
  if (role === "tutor") {
    return (
      <div className="rounded-lg border border-dashed border-border p-12 text-center">
        <Briefcase className="mx-auto h-12 w-12 text-text-secondary" />
        <h3 className="mt-4 font-semibold text-text-primary">No opportunities available</h3>
        <p className="mt-1 text-sm text-text-secondary">
          Check back later for new opportunities from employers
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-dashed border-border p-12 text-center">
      <Briefcase className="mx-auto h-12 w-12 text-text-secondary" />
      <h3 className="mt-4 font-semibold text-text-primary">No opportunities yet</h3>
      <p className="mt-1 text-sm text-text-secondary">
        Post your first opportunity to start receiving proposals from experts
      </p>
    </div>
  );
}

// ============================================================================
// PAGE COMPONENT
// ============================================================================

export default function OpportunitiesPage() {
  const params = useParams();
  const role = params.role as string;
  const router = useRouter();
  const isEmployer = role === "employer";

  // Only employers can see their own opportunities
  const { data: opportunities = [], isLoading, error } = useMyOpportunities();

  // For tutors, only show open opportunities (browse mode)
  const displayedOpportunities = isEmployer
    ? opportunities
    : opportunities.filter((o) => o.status === "open");

  // Separate by status for employer view
  const openOpportunities = displayedOpportunities.filter((o) => o.status === "open");
  const draftOpportunities = displayedOpportunities.filter((o) => o.status === "draft");
  const closedOpportunities = displayedOpportunities.filter(
    (o) => o.status === "closed" || o.status === "filled"
  );

  // ============================================================================
  // EMPLOYER VIEW - My Opportunities
  // ============================================================================

  if (isEmployer) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Header with CTA */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">My Opportunities</h1>
            <p className="mt-2 text-sm text-text-secondary">
              Manage the roles and projects you&apos;re hiring for
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            {/* View All Proposals */}
            <Link
              href={`/${role}/opportunities/proposals`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              <Eye className="h-4 w-4" />
              View All Proposals
            </Link>

            {/* Post Opportunity */}
            <button
              onClick={() => router.push(`/${role}/opportunities/new`)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              <Plus className="h-4 w-4" />
              Post Opportunity
            </button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-6 rounded-lg border border-error/20 bg-error/10 p-4">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-error flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-error">Failed to load opportunities</p>
                <p className="mt-1 text-xs text-error/80">{getApiErrorMessage(error)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && opportunities.length === 0 && <EmptyState role={role} />}

        {/* Open Opportunities */}
        {!isLoading && openOpportunities.length > 0 && (
          <div className="mb-10">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-text-primary">
                Active Opportunities
                <span className="ml-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-success/10 text-xs font-bold text-success">
                  {openOpportunities.length}
                </span>
              </h2>
            </div>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {openOpportunities.map((opp) => (
                <EmployerOpportunityCard key={opp.id} opportunity={opp} role={role} />
              ))}
            </div>
          </div>
        )}

        {/* Draft Opportunities */}
        {!isLoading && draftOpportunities.length > 0 && (
          <div className="mb-10">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-text-primary">
                Drafts
                <span className="ml-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-text-secondary/10 text-xs font-bold text-text-secondary">
                  {draftOpportunities.length}
                </span>
              </h2>
            </div>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {draftOpportunities.map((opp) => (
                <EmployerOpportunityCard key={opp.id} opportunity={opp} role={role} />
              ))}
            </div>
          </div>
        )}

        {/* Closed Opportunities */}
        {!isLoading && closedOpportunities.length > 0 && (
          <div>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-text-primary">
                Closed
                <span className="ml-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-border/10 text-xs font-bold text-text-secondary">
                  {closedOpportunities.length}
                </span>
              </h2>
            </div>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {closedOpportunities.map((opp) => (
                <EmployerOpportunityCard key={opp.id} opportunity={opp} role={role} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // TUTOR VIEW - Browse Opportunities (Read-Only)
  // ============================================================================

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Browse Opportunities</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Explore available opportunities and submit proposals
        </p>
      </div>

      {/* Error State */}
      {error && (
        <div className="mb-6 rounded-lg border border-error/20 bg-error/10 p-4">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-error flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-error">Failed to load opportunities</p>
              <p className="mt-1 text-xs text-error/80">{getApiErrorMessage(error)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && displayedOpportunities.length === 0 && <EmptyState role={role} />}

      {/* Opportunities Grid */}
      {!isLoading && displayedOpportunities.length > 0 && (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {displayedOpportunities.map((opp) => (
            <TutorOpportunityCard key={opp.id} opportunity={opp} role={role} />
          ))}
        </div>
      )}
    </div>
  );
}
