// API-aligned mock reviews data
// Shaped to match: { success, statusCode, data: {...}, meta: { timestamp } }
// TODO: Replace with real API calls to GET /tutors/{id}/reviews

export interface ReviewData {
  id: string;
  studentName: string;
  studentPhoto: string | null;
  rating: number;
  title: string;
  text: string;
  date: string; // ISO format
  helpful: number;
}

export interface GetReviewsResponse {
  success: boolean;
  statusCode: number;
  data: {
    reviews: ReviewData[];
    meta: {
      total: number;
      page: number;
      limit: number;
      averageRating: number;
    };
  };
  meta: {
    timestamp: string;
  };
}

// Mock reviews data
const REVIEWS_BY_TUTOR: Record<string, ReviewData[]> = {
  "1": [
    {
      id: "r1",
      studentName: "Alex Thompson",
      studentPhoto: null,
      rating: 5,
      title: "Excellent teacher, highly recommend!",
      text: "Sarah is an amazing tutor. She breaks down complex concepts into easy-to-understand pieces. Her teaching style is engaging and interactive. I learned more in her sessions than I did in my entire bootcamp.",
      date: "2026-08-05T10:30:00Z",
      helpful: 24,
    },
    {
      id: "r2",
      studentName: "Jordan Lee",
      studentPhoto: null,
      rating: 5,
      title: "Got my first dev job thanks to Sarah",
      text: "I was struggling with React and didn't know how to build real projects. Sarah helped me build a portfolio project that got me hired. She's patient, knowledgeable, and genuinely cares about her students.",
      date: "2026-08-02T14:15:00Z",
      helpful: 31,
    },
    {
      id: "r3",
      studentName: "Maya Patel",
      studentPhoto: null,
      rating: 4,
      title: "Great sessions, very responsive",
      text: "Sarah responds quickly to messages and is always willing to help. The sessions are well-structured and she adapts to my learning pace. Would definitely recommend her to anyone learning web development.",
      date: "2026-07-28T09:45:00Z",
      helpful: 18,
    },
    {
      id: "r4",
      studentName: "Chris Davis",
      studentPhoto: null,
      rating: 5,
      title: "Best investment in my learning",
      text: "I've had tutors before but Sarah is on another level. She doesn't just answer questions, she helps you think through problems. The real-world examples she uses make everything click.",
      date: "2026-07-20T16:20:00Z",
      helpful: 27,
    },
  ],
  "2": [
    {
      id: "r5",
      studentName: "Sam Wilson",
      studentPhoto: null,
      rating: 5,
      title: "Perfect for transitioning to data science",
      text: "Marcus made the transition from software engineering to data science smooth and exciting. He explained statistical concepts in a way that finally made sense to me.",
      date: "2026-08-04T11:00:00Z",
      helpful: 19,
    },
    {
      id: "r6",
      studentName: "Nina Gupta",
      studentPhoto: null,
      rating: 4,
      title: "Knowledgeable and patient instructor",
      text: "Marcus has deep expertise in machine learning. He answers questions thoroughly and doesn't make you feel rushed. The project-based approach really helps solidify concepts.",
      date: "2026-07-30T13:45:00Z",
      helpful: 22,
    },
  ],
  "3": [
    {
      id: "r7",
      studentName: "Emma Rodriguez",
      studentPhoto: null,
      rating: 5,
      title: "Finally understood calculus!",
      text: "I was dreading calculus but James made it fun and intuitive. His visual explanations helped me understand concepts I'd struggled with for months.",
      date: "2026-08-06T10:15:00Z",
      helpful: 33,
    },
    {
      id: "r8",
      studentName: "Tom Brown",
      studentPhoto: null,
      rating: 4,
      title: "Great SAT math prep",
      text: "Improved my math score by 150 points with James's help. He focuses on test strategy alongside the math concepts, which was exactly what I needed.",
      date: "2026-08-01T15:30:00Z",
      helpful: 29,
    },
  ],
  "4": [
    {
      id: "r9",
      studentName: "Lisa Chen",
      studentPhoto: null,
      rating: 5,
      title: "Helped me land a design job",
      text: "Lisa's teaching combines design principles with practical React implementation. The portfolio projects we built together got me interviews and eventually a job offer.",
      date: "2026-08-03T12:00:00Z",
      helpful: 41,
    },
    {
      id: "r10",
      studentName: "Miguel Santos",
      studentPhoto: null,
      rating: 5,
      title: "Best design tutor I've found",
      text: "Lisa is not just a great teacher but an inspiring designer. She challenges you to think critically about design decisions and helps you develop your own style.",
      date: "2026-07-25T14:45:00Z",
      helpful: 26,
    },
  ],
  "5": [
    {
      id: "r11",
      studentName: "Yuki Tanaka",
      studentPhoto: null,
      rating: 5,
      title: "Passed IELTS thanks to Elena",
      text: "Elena's teaching is highly personalized. She identified my weak areas and gave me targeted practice. I passed IELTS on my first attempt with a score I'm proud of.",
      date: "2026-08-07T09:30:00Z",
      helpful: 38,
    },
    {
      id: "r12",
      studentName: "Paulo Silva",
      studentPhoto: null,
      rating: 5,
      title: "Transformed my English skills",
      text: "Coming from a non-English background, I was worried about my English for work. Elena made me feel confident and her conversational teaching style is super effective.",
      date: "2026-08-02T11:20:00Z",
      helpful: 35,
    },
  ],
  "6": [
    {
      id: "r13",
      studentName: "Sophie Laurent",
      studentPhoto: null,
      rating: 5,
      title: "Piano lessons that actually work",
      text: "David combines classical rigor with encouragement. He helped me progress from absolute beginner to playing simple pieces in just 3 months. Highly recommend!",
      date: "2026-08-06T15:00:00Z",
      helpful: 21,
    },
    {
      id: "r14",
      studentName: "Marcus Olson",
      studentPhoto: null,
      rating: 4,
      title: "Excellent music theory instructor",
      text: "David's music theory lessons are clear and comprehensive. He explains why things work the way they do, not just the rules. Great teacher overall.",
      date: "2026-08-01T10:45:00Z",
      helpful: 17,
    },
  ],
};

// Mock get reviews response - API-aligned
export const getMockReviewsResponse = (
  tutorId: string,
  page = 1,
  limit = 10
): GetReviewsResponse => {
  const tutorReviews = REVIEWS_BY_TUTOR[tutorId] || [];
  const total = tutorReviews.length;
  const start = (page - 1) * limit;
  const end = start + limit;
  const reviews = tutorReviews.slice(start, end);

  // Calculate average rating
  const averageRating =
    tutorReviews.length > 0
      ? tutorReviews.reduce((sum, r) => sum + r.rating, 0) / tutorReviews.length
      : 0;

  return {
    success: true,
    statusCode: 200,
    data: {
      reviews,
      meta: {
        total,
        page,
        limit,
        averageRating: Math.round(averageRating * 10) / 10,
      },
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
};
