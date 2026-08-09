// "use client";

// import { BookOpen, Users, Award, Calendar, Zap } from "lucide-react";
// import { StatCard } from "./stat-card";
// import { WelcomeSection } from "./welcome-section";
// import { QuickActions } from "./quick-actions";
// import { RecentActivity } from "./recent-activity";
// import { EmptyState } from "./empty-state";

// interface LearnerDashboardProps {
//   userName: string;
// }

// export function LearnerDashboard({ userName }: LearnerDashboardProps) {
//   // TODO: Replace with real API data from GET /learner-profiles/me or similar
//   const stats = {
//     coursesCompleted: 3,
//     hoursLearned: 24.5,
//     certificatesEarned: 2,
//     currentStreak: 5,
//   };

//   // TODO: Replace with real data from GET /bookings or similar
//   const recentActivities = [
//     {
//       id: "1",
//       title: "Completed Python Basics",
//       description: "You finished the Python Basics course with 92%",
//       timestamp: "2 days ago",
//       icon: <Award className="h-5 w-5" />,
//       status: "success" as const,
//     },
//     {
//       id: "2",
//       title: "Session with John Smith",
//       description: "1-on-1 tutoring session scheduled for tomorrow",
//       timestamp: "Just now",
//       icon: <Calendar className="h-5 w-5" />,
//       status: "pending" as const,
//     },
//     {
//       id: "3",
//       title: "Joined Web Development Community",
//       description: "You joined the Web Development community",
//       timestamp: "1 week ago",
//       icon: <Users className="h-5 w-5" />,
//       status: "success" as const,
//     },
//   ];

//   const quickActions = [
//     {
//       label: "Book a tutor",
//       description: "Find and book expert tutors",
//       icon: <BookOpen className="h-5 w-5" />,
//       href: "/learner/search",
//       variant: "primary" as const,
//     },
//     {
//       label: "View certificates",
//       description: "Check your earned certificates",
//       icon: <Award className="h-5 w-5" />,
//       href: "/learner/certificates",
//     },
//     {
//       label: "Join communities",
//       description: "Connect with other learners",
//       icon: <Users className="h-5 w-5" />,
//       href: "/learner/communities",
//     },
//   ];

//   return (
//     <div className="space-y-8">
//       <WelcomeSection userName={userName} role="learner" />

//       {/* Stats Grid */}
//       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//         <StatCard
//           label="Courses Completed"
//           value={stats.coursesCompleted}
//           icon={<BookOpen className="h-5 w-5" />}
//           delay={0}
//         />
//         <StatCard
//           label="Hours Learned"
//           value={stats.hoursLearned}
//           subtext="This month"
//           icon={<Zap className="h-5 w-5" />}
//           delay={0.05}
//         />
//         <StatCard
//           label="Certificates"
//           value={stats.certificatesEarned}
//           icon={<Award className="h-5 w-5" />}
//           delay={0.1}
//         />
//         <StatCard
//           label="Learning Streak"
//           value={`${stats.currentStreak} days`}
//           trend="up"
//           trendValue="Keep it up!"
//           icon={<Zap className="h-5 w-5" />}
//           delay={0.15}
//         />
//       </div>

//       {/* Quick Actions */}
//       <QuickActions actions={quickActions} delay={0.2} />

//       {/* Upcoming Sessions - TODO: Replace with real data */}
//       <div className="rounded-lg border border-border bg-surface-card p-6">
//         <h2 className="mb-6 text-lg font-semibold text-text-primary">
//           Upcoming sessions
//         </h2>
//         <EmptyState
//           icon={<Calendar className="h-12 w-12" />}
//           title="No sessions scheduled"
//           description="Book a tutoring session to get started on your learning journey."
//           actionLabel="Book now"
//           actionHref="/learner/search"
//           delay={0.3}
//         />
//       </div>

//       {/* Recent Activity */}
//       <RecentActivity activities={recentActivities} delay={0.35} />
//     </div>
//   );
// }


"use client";

import { BookOpen, Users, Award, Calendar, Zap } from "lucide-react";
import { getMockDashboardStatsResponse } from "@/lib/mock-data/dashboard-stats";
import { StatCard } from "./stat-card";
import { WelcomeSection } from "./welcome-section";
import { QuickActions } from "./quick-actions";
import { RecentActivity } from "./recent-activity";
import { EmptyState } from "./empty-state";

interface LearnerDashboardProps {
  userName: string;
}

export function LearnerDashboard({ userName }: LearnerDashboardProps) {
  // TODO: Replace with real API data from GET /learner-profiles/me or similar
  const statsResponse = getMockDashboardStatsResponse();
  const stats = {
    coursesCompleted: statsResponse.data.coursesCompleted,
    hoursLearned: statsResponse.data.hoursLearned,
    certificatesEarned: statsResponse.data.certificates,
    currentStreak: statsResponse.data.learningStreak,
  };

  // TODO: Replace with real data from GET /bookings or similar
  const recentActivities = [
    {
      id: "1",
      title: "Completed Python Basics",
      description: "You finished the Python Basics course with 92%",
      timestamp: "2 days ago",
      icon: <Award className="h-5 w-5" />,
      status: "success" as const,
    },
    {
      id: "2",
      title: "Session with John Smith",
      description: "1-on-1 tutoring session scheduled for tomorrow",
      timestamp: "Just now",
      icon: <Calendar className="h-5 w-5" />,
      status: "pending" as const,
    },
    {
      id: "3",
      title: "Joined Web Development Community",
      description: "You joined the Web Development community",
      timestamp: "1 week ago",
      icon: <Users className="h-5 w-5" />,
      status: "success" as const,
    },
  ];

  const quickActions = [
    {
      label: "Book a tutor",
      description: "Find and book expert tutors",
      icon: <BookOpen className="h-5 w-5" />,
      href: "/learner/search",
      variant: "primary" as const,
    },
    {
      label: "View certificates",
      description: "Check your earned certificates",
      icon: <Award className="h-5 w-5" />,
      href: "/learner/certificates",
    },
    {
      label: "Join communities",
      description: "Connect with other learners",
      icon: <Users className="h-5 w-5" />,
      href: "/learner/communities",
    },
  ];

  return (
    <div className="space-y-8">
      <WelcomeSection userName={userName} role="learner" />

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Courses Completed"
          value={stats.coursesCompleted}
          icon={<BookOpen className="h-6 w-6" />}
          color="blue"
        />
        <StatCard
          label="Hours Learned"
          value={stats.hoursLearned}
          icon={<Zap className="h-6 w-6" />}
          color="amber"
          subtitle="This month"
        />
        <StatCard
          label="Certificates"
          value={stats.certificatesEarned}
          icon={<Award className="h-6 w-6" />}
          color="emerald"
        />
        <StatCard
          label="Learning Streak"
          value={`${stats.currentStreak} days`}
          icon={<Calendar className="h-6 w-6" />}
          color="rose"
          subtitle="Keep it up!"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions actions={quickActions} />

      {/* Recent Activity */}
      <RecentActivity activities={recentActivities} />

      {/* Empty State - Uncomment if no activities */}
      {/* <EmptyState 
        title="No recent activity"
        description="Start learning by booking a tutor session"
        action={{ label: "Book a tutor", href: "/learner/search" }}
      /> */}
    </div>
  );
}

