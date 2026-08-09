// API-aligned mock portfolio data
// Shaped to match: { success, statusCode, data: {...}, meta: { timestamp } }
// TODO: Replace with real API calls to GET /tutors/{id}/portfolio

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string; // URL
  link: string; // URL
  date: string; // ISO format or YYYY-MM
}

export interface GetPortfolioResponse {
  success: boolean;
  statusCode: number;
  data: {
    items: PortfolioItem[];
  };
  meta: {
    timestamp: string;
  };
}

// Mock portfolio items by tutor
const PORTFOLIO_BY_TUTOR: Record<string, PortfolioItem[]> = {
  "1": [
    {
      id: "p1",
      title: "E-commerce Platform Build",
      description: "Built a full-stack e-commerce platform using React, Node.js, and MongoDB. Features include user authentication, product catalog, shopping cart, and payment integration.",
      image: "https://via.placeholder.com/400x300?text=E-commerce+Platform",
      link: "https://github.com/example/ecommerce",
      date: "2026-06",
    },
    {
      id: "p2",
      title: "Real-time Chat Application",
      description: "Created a real-time chat app using React and Firebase with WebSocket support for instant messaging.",
      image: "https://via.placeholder.com/400x300?text=Chat+App",
      link: "https://github.com/example/chat-app",
      date: "2026-05",
    },
    {
      id: "p3",
      title: "Task Management Dashboard",
      description: "Developed a task management system with real-time collaboration features using React and Supabase.",
      image: "https://via.placeholder.com/400x300?text=Task+Dashboard",
      link: "https://github.com/example/task-manager",
      date: "2026-04",
    },
  ],
  "2": [
    {
      id: "p4",
      title: "Customer Churn Prediction Model",
      description: "Built a machine learning model to predict customer churn using scikit-learn and Pandas. Achieved 87% accuracy on test dataset.",
      image: "https://via.placeholder.com/400x300?text=ML+Model",
      link: "https://github.com/example/churn-prediction",
      date: "2026-07",
    },
    {
      id: "p5",
      title: "Sales Analytics Dashboard",
      description: "Created an interactive analytics dashboard using Python, Tableau, and SQL to visualize sales trends and KPIs.",
      image: "https://via.placeholder.com/400x300?text=Analytics+Dashboard",
      link: "https://example.com/analytics",
      date: "2026-06",
    },
  ],
  "3": [
    {
      id: "p6",
      title: "AP Calculus Test Prep Guide",
      description: "Comprehensive guide covering all major calculus topics with practice problems and solutions.",
      image: "https://via.placeholder.com/400x300?text=Calculus+Guide",
      link: "https://example.com/calculus-guide",
      date: "2026-08",
    },
    {
      id: "p7",
      title: "SAT Math Strategy Course",
      description: "Complete SAT math prep course with 50+ hours of video lessons and 200+ practice problems.",
      image: "https://via.placeholder.com/400x300?text=SAT+Course",
      link: "https://example.com/sat-course",
      date: "2026-07",
    },
  ],
  "4": [
    {
      id: "p8",
      title: "SaaS Product Design System",
      description: "Designed comprehensive UI design system for a B2B SaaS product with 150+ components in Figma.",
      image: "https://via.placeholder.com/400x300?text=Design+System",
      link: "https://example.com/design-system",
      date: "2026-07",
    },
    {
      id: "p9",
      title: "Mobile App Redesign",
      description: "Complete redesign of a mobile fitness app with improved UX and modern visual language.",
      image: "https://via.placeholder.com/400x300?text=Mobile+App",
      link: "https://example.com/mobile-redesign",
      date: "2026-06",
    },
    {
      id: "p10",
      title: "Responsive Website Build",
      description: "Built responsive website for startup using React, Tailwind CSS, and modern design practices.",
      image: "https://via.placeholder.com/400x300?text=Website",
      link: "https://example.com/startup-website",
      date: "2026-05",
    },
  ],
  "5": [
    {
      id: "p11",
      title: "IELTS Writing Guide",
      description: "Complete guide to IELTS writing with sample essays, feedback, and improvement strategies.",
      image: "https://via.placeholder.com/400x300?text=IELTS+Guide",
      link: "https://example.com/ielts-guide",
      date: "2026-08",
    },
  ],
  "6": [
    {
      id: "p12",
      title: "Piano Recital - Classical Pieces",
      description: "Professional recording of classical piano pieces performed for advanced students.",
      image: "https://via.placeholder.com/400x300?text=Piano+Recital",
      link: "https://example.com/piano-recital",
      date: "2026-08",
    },
    {
      id: "p13",
      title: "Music Theory Tutorial Series",
      description: "Complete video series covering music theory fundamentals for piano students.",
      image: "https://via.placeholder.com/400x300?text=Theory+Series",
      link: "https://example.com/music-theory",
      date: "2026-07",
    },
  ],
};

// Mock get portfolio response - API-aligned
export const getMockPortfolioResponse = (
  tutorId: string
): GetPortfolioResponse => {
  const items = PORTFOLIO_BY_TUTOR[tutorId] || [];

  return {
    success: true,
    statusCode: 200,
    data: {
      items,
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
};
