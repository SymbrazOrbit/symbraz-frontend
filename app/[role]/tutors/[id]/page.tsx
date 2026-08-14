// "use client";

// import { useParams } from "next/navigation";
// import { useState } from "react";
// import { motion } from "framer-motion";
// import { ArrowLeft } from "lucide-react";
// import Link from "next/link";
// import { TutorHero } from "@/components/tutor-detail/hero-section";
// import { TutorAbout } from "@/components/tutor-detail/about-section";
// import { TutorExpertise } from "@/components/tutor-detail/expertise-section";
// import { TutorPricing } from "@/components/tutor-detail/pricing-section";
// import { TutorPortfolio } from "@/components/tutor-detail/portfolio-section";
// import { TutorReviews } from "@/components/tutor-detail/reviews-section";
// import { TutorAvailability } from "@/components/tutor-detail/availability-section";
// import { SimilarTutors } from "@/components/tutor-detail/similar-tutors";

// // Mock tutors - TODO: Replace with real data from API
// const MOCK_TUTORS: Record<string, any> = {
//   "1": {
//     id: "1",
//     userId: "user1",
//     displayName: "Sarah Chen",
//     headline: "Python & Web Development Expert",
//     bio: "Experienced tutor with 7 years teaching Python, JavaScript, and React to students of all levels.",
//     fullBio: "I'm a passionate educator with 7 years of experience teaching programming to students from complete beginners to advanced developers. My approach focuses on hands-on learning with real-world projects. I specialize in Python, JavaScript, and React, and I love helping students understand not just the 'how' but the 'why' behind code.\n\nWhen I'm not teaching, I contribute to open-source projects and stay current with the latest web development trends.",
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
//     education: "BS Computer Science from UC Berkeley",
//     teachingStyle: "I believe in learning by doing. My sessions combine theory with practical coding exercises. I adapt to each student's pace and learning style.",
//     successStories: ["Helped 50+ students land their first developer jobs"],
//     industriesServed: ["Tech Startups", "Fortune 500 Companies"],
//     maxStudentsPerSession: 1,
//     minSessionDuration: 30,
//   },
//   "2": {
//     id: "2",
//     userId: "user2",
//     displayName: "Marcus Johnson",
//     headline: "Data Science & Machine Learning",
//     bio: "Data scientist with 5 years experience. Specializing in Python, SQL, and machine learning projects.",
//     fullBio: "With a background in Statistics and Computer Science, I help students master the fundamentals of data science. From exploratory data analysis to building machine learning models, I break down complex concepts into digestible lessons.",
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
//     education: "MS Data Science from Stanford",
//     teachingStyle: "Project-based learning with real datasets and industry-standard tools.",
//     successStories: ["Helped students transition into data science careers"],
//     industriesServed: ["Data Analytics", "AI/ML"],
//     maxStudentsPerSession: 1,
//     minSessionDuration: 45,
//   },
//   "3": {
//     id: "3",
//     userId: "user3",
//     displayName: "Emma Wilson",
//     headline: "English Language & IELTS Preparations",
//     bio: "Classically trained pianist with 10 years teaching experience. All levels welcome.",
//     fullBio: "I'm a classically trained pianist from Seoul who has been teaching music theory and piano for 10 years. I work with students of all ages and levels, from complete beginners to advanced musicians preparing for conservatory auditions.",
//     photoUrl: null,
//     rating: 4.7,
//     reviewCount: 76,
//     hourlyRate: 50,
//     experienceYears: 10,
//     subjects: ["Piano", "Music Theory", "Composition"],
//     languages: ["English", "Korean", "Japanese"],
//     certifications: ["Royal College of Music Diploma"],
//     availability: "flexible",
//     country: "South Korea",
//     responseTime: "1 hour",
//     successRate: 90,
//     studentsCount: 52,
//     verificationStatus: "verified",
//     badges: ["Expert"],
//     deliveryMode: ["virtual", "hybrid"],
//     education: "Diploma in Piano Performance from Royal College of Music",
//     teachingStyle: "Structured approach combining classical technique with modern learning methods.",
//     successStories: ["10+ students accepted to prestigious music schools"],
//     industriesServed: ["Music Education", "Conservatory Prep"],
//     maxStudentsPerSession: 1,
//     minSessionDuration: 45,
//   },
//   "4": {
//     id: "4",
//     userId: "user4",
//     displayName: "James Park",
//     headline: "Mathematics Tutor - K-12 & College",
//     bio: "Passionate about making mathematics accessible. Specialized in algebra, calculus, and test prep.",
//     fullBio: "I'm dedicated to helping students understand mathematics concepts deeply rather than just memorizing formulas. With 8 years of teaching experience, I've worked with students from middle school through college level. I specialize in algebra, geometry, calculus, and SAT/ACT prep.",
//     photoUrl: null,
//     rating: 4.6,
//     reviewCount: 87,
//     hourlyRate: 40,
//     experienceYears: 8,
//     subjects: ["Mathematics", "Science", "Test Prep"],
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
//     education: "BS Mathematics from MIT",
//     teachingStyle: "Interactive problem-solving with visual explanations. I encourage questions and critical thinking.",
//     successStories: ["Helped students improve scores by 200+ SAT points"],
//     industriesServed: ["K-12 Education", "Test Prep"],
//     maxStudentsPerSession: 1,
//     minSessionDuration: 30,
//   },
//   "5": {
//     id: "5",
//     userId: "user5",
//     displayName: "Lisa Rodriguez",
//     headline: "UI/UX Design & Web Development",
//     bio: "Designer and developer with 6 years experience. Teaching Figma, React, and modern web design.",
//     fullBio: "I'm passionate about teaching the intersection of design and development. With 6 years of experience at top design agencies and tech companies, I teach practical skills that land jobs. My curriculum covers Figma, prototyping, responsive design, and modern React development.",
//     photoUrl: null,
//     rating: 4.9,
//     reviewCount: 112,
//     hourlyRate: 60,
//     experienceYears: 6,
//     subjects: ["Web Development", "Design", "UI/UX"],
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
//     education: "BFA Graphic Design + Self-taught Developer",
//     teachingStyle: "Real-world project based learning. We build actual portfolio projects during lessons.",
//     successStories: ["20+ students landed design and dev roles"],
//     industriesServed: ["Design Agencies", "Tech Startups"],
//     maxStudentsPerSession: 1,
//     minSessionDuration: 45,
//   },
//   "6": {
//     id: "6",
//     userId: "user6",
//     displayName: "Ahmed Hassan",
//     headline: "Business and Marketing Consultant",
//     bio: "Native speaker offering ESL, writing, and literature courses. Specialized in IELTS and essay writing.",
//     fullBio: "As a native English speaker with a Masters in English Literature, I specialize in helping non-native speakers achieve fluency and helping writers develop their craft. I've helped hundreds of students pass IELTS exams and improve their academic writing.",
//     photoUrl: null,
//     rating: 4.8,
//     reviewCount: 125,
//     hourlyRate: 35,
//     experienceYears: 9,
//     subjects: ["English", "Writing", "Literature"],
//     languages: ["English", "Russian", "French"],
//     certifications: ["IELTS Instructor", "Cambridge English"],
//     availability: "flexible",
//     country: "Canada",
//     responseTime: "30 minutes",
//     successRate: 94,
//     studentsCount: 95,
//     verificationStatus: "verified",
//     badges: ["Top Rated", "Super Responsive"],
//     deliveryMode: ["virtual"],
//     education: "MA English Literature from Oxford",
//     teachingStyle: "Conversational and engaging. We focus on practical communication and writing skills.",
//     successStories: ["98% of students pass IELTS on first attempt"],
//     industriesServed: ["ESL Education", "Academic Writing"],
//     maxStudentsPerSession: 1,
//     minSessionDuration: 30,
//   },
// };

// const MOCK_SIMILAR_TUTORS = [
//   MOCK_TUTORS["2"],
//   MOCK_TUTORS["3"],
//   MOCK_TUTORS["4"],
// ];

// export default function TutorDetailPage() {
//   const params = useParams();
//   const role = (params?.role as string) || "learner";
//   const tutorId = (params?.id as string) || "";
//   const [reviewSort, setReviewSort] = useState<"recent" | "highest" | "helpful">("recent");

//   const tutor = tutorId ? MOCK_TUTORS[tutorId] : null;

//   if (!tutor) {
//     return (
//       <div className="flex min-h-screen items-center justify-center">
//         <div className="text-center">
//           <p className="text-lg font-semibold text-text-primary mb-4">
//             Tutor not found
//           </p>
//           <Link
//             href={`/${role}/search`}
//             className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to search
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen pb-20 lg:pb-0">
//       <div className="mb-8">
//         <Link
//           href={`/${role}/search`}
//           className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-4"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to search
//         </Link>
//       </div>

//       <div className="max-w-4xl space-y-8">
//         <TutorHero tutor={tutor} />

//         <div className="grid gap-8 lg:grid-cols-3">
//           <div className="lg:col-span-2 space-y-8">
//             <TutorAbout tutor={tutor} />
//             <TutorExpertise tutor={tutor} />
//             <TutorPortfolio items={undefined} isLoading={false} />
//             <TutorReviews data={undefined} isLoading={false} onSortChange={setReviewSort} />
//           </div>

//           <div className="space-y-6">
//             <div className="lg:sticky lg:top-6">
//               <TutorPricing tutor={tutor} delay={0} />
//             </div>
//           </div>
//         </div>

//         <TutorAvailability availability={undefined} isLoading={false} tutorId={tutorId} />

//         <motion.div
//           initial={{ opacity: 0, y: 8 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4, delay: 0.45 }}
//           className="border-t border-border pt-8"
//         >
//           <SimilarTutors tutors={MOCK_SIMILAR_TUTORS} />
//         </motion.div>
//       </div>

//       <motion.div
//         initial={{ opacity: 0, y: 8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4, delay: 0.1 }}
//         className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface-card p-4 shadow-lg lg:hidden"
//       >
//         <Link
//           href={`/${role}/booking/${tutorId}`}
//           className="block w-full rounded-md bg-primary px-4 py-3 text-center font-medium text-white hover:bg-primary/90 transition-colors"
//         >
//           Book a Session
//         </Link>
//       </motion.div>
//     </div>
//   );
// }



"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { TutorHero } from "@/components/tutor-detail/hero-section";
import { TutorAbout } from "@/components/tutor-detail/about-section";
import { TutorExpertise } from "@/components/tutor-detail/expertise-section";
import { TutorPricing } from "@/components/tutor-detail/pricing-section";
import { TutorPortfolio } from "@/components/tutor-detail/portfolio-section";
import { TutorReviews } from "@/components/tutor-detail/reviews-section";
import { TutorAvailability } from "@/components/tutor-detail/availability-section";
import { SimilarTutors } from "@/components/tutor-detail/similar-tutors";
import { MOCK_TUTORS, getMockSimilarTutorsResponse } from "@/lib/mock-data/tutors";

export default function TutorDetailPage() {
  const params = useParams();
  const role = (params?.role as string) || "learner";
  const tutorId = (params?.id as string) || "";
  const [reviewSort, setReviewSort] = useState<"recent" | "highest" | "helpful">("recent");

  const tutor = tutorId ? MOCK_TUTORS[tutorId] : null;
  const similarResponse = tutorId ? getMockSimilarTutorsResponse(tutorId) : null;
  const similarTutors = similarResponse?.data.tutors || [];

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-text-primary mb-4">
            Tutor not found
          </p>
          <Link
            href={`/${role}/search`}
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to search
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <div className="mb-8">
        <Link
          href={`/${role}/search`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to search
        </Link>
      </div>

      <div className="max-w-4xl space-y-8 mx-auto">
        <TutorHero tutor={tutor} />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <TutorAbout tutor={tutor} />
            <TutorExpertise tutor={tutor} />
            <TutorPortfolio items={undefined} isLoading={false} />
            <TutorReviews data={undefined} isLoading={false} onSortChange={setReviewSort} />
          </div>

          <div className="space-y-6">
            <div className="lg:sticky lg:top-6">
              <TutorPricing tutor={tutor} delay={0} />
            </div>
          </div>
        </div>

        <TutorAvailability availability={undefined} isLoading={false} tutorId={tutorId} />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="border-t border-border pt-8"
        >
          <SimilarTutors tutors={similarTutors} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface-card p-4 shadow-lg lg:hidden"
      >
        <Link
          href={`/${role}/booking/${tutorId}`}
          className="block w-full rounded-md bg-primary px-4 py-3 text-center font-medium text-white hover:bg-primary/90 transition-colors"
        >
          Book a Session
        </Link>
      </motion.div>
    </div>
  );
}

