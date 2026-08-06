// import {
//   BarChart3,
//   BookOpen,
//   Briefcase,
//   Calendar,
//   Home,
//   MessageSquare,
//   Settings,
//   Users,
//   Video,
//   Wallet,
//   LogOut,
// } from "lucide-react";

// type Role = "learner" | "tutor" | "employer";

// export interface SidebarItem {
//   label: string;
//   href: string;
//   icon: React.ComponentType<{ className?: string }>;
//   divider?: boolean;
// }

// const BASE_ITEMS: Record<Role, SidebarItem[]> = {
//   learner: [
//     { label: "Dashboard", href: "/learner/dashboard", icon: Home },
//     { label: "My Tutors", href: "/learner/tutors", icon: Users },
//     { label: "My Bookings", href: "/learner/bookings", icon: Calendar },
//     { label: "Communities", href: "/learner/communities", icon: Users },
//     { label: "Certificates", href: "/learner/certificates", icon: BookOpen },
//     { label: "Wallet", href: "/learner/wallet", icon: Wallet },
//     { label: "Messages", href: "/learner/messages", icon: MessageSquare },
//     { label: "Video Meetings", href: "/learner/meetings", icon: Video },
//     { label: "Notifications", href: "/learner/notifications", icon: BarChart3 },
//     { label: "Calendar", href: "/learner/calendar", icon: Calendar },
//     { divider: true },
//     { label: "Settings", href: "/learner/settings", icon: Settings },
//   ],
//   tutor: [
//     { label: "Dashboard", href: "/tutor/dashboard", icon: Home },
//     { label: "My Bookings", href: "/tutor/bookings", icon: Calendar },
//     { label: "My Students", href: "/tutor/students", icon: Users },
//     { label: "My Listings", href: "/tutor/listings", icon: BookOpen },
//     { label: "Portfolio", href: "/tutor/portfolio", icon: Briefcase },
//     { label: "Communities", href: "/tutor/communities", icon: Users },
//     { label: "Wallet", href: "/tutor/wallet", icon: Wallet },
//     { label: "Analytics", href: "/tutor/analytics", icon: BarChart3 },
//     { label: "Messages", href: "/tutor/messages", icon: MessageSquare },
//     { label: "Video Meetings", href: "/tutor/meetings", icon: Video },
//     { label: "Calendar", href: "/tutor/calendar", icon: Calendar },
//     { divider: true },
//     { label: "Settings", href: "/tutor/settings", icon: Settings },
//   ],
//   employer: [
//     { label: "Dashboard", href: "/employer/dashboard", icon: Home },
//     { label: "Find Experts", href: "/employer/experts", icon: Users },
//     { label: "My Projects", href: "/employer/projects", icon: Briefcase },
//     { label: "Opportunities", href: "/employer/opportunities", icon: BookOpen },
//     { label: "Interviews", href: "/employer/interviews", icon: Video },
//     { label: "Contracts", href: "/employer/contracts", icon: Briefcase },
//     { label: "Wallet", href: "/employer/wallet", icon: Wallet },
//     { label: "Reports", href: "/employer/reports", icon: BarChart3 },
//     { label: "Messages", href: "/employer/messages", icon: MessageSquare },
//     { label: "Calendar", href: "/employer/calendar", icon: Calendar },
//     { divider: true },
//     { label: "Settings", href: "/employer/settings", icon: Settings },
//   ],
// };

// export function getSidebarItems(role: Role): SidebarItem[] {
//   return BASE_ITEMS[role] || [];
// }

// export function getRoleLabel(role: Role): string {
//   const labels: Record<Role, string> = {
//     learner: "Learner",
//     tutor: "Tutor",
//     employer: "Employer",
//   };
//   return labels[role];
// }

// export function isValidRole(role: string): role is Role {
//   return ["learner", "tutor", "employer"].includes(role);
// }


import {
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  Home,
  MessageSquare,
  Settings,
  Users,
  Video,
  Wallet,
} from "lucide-react";

type Role = "learner" | "tutor" | "employer";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  divider?: false;
};

type DividerItem = {
  divider: true;
};

export type SidebarItem = NavItem | DividerItem;

const BASE_ITEMS: Record<Role, SidebarItem[]> = {
  learner: [
    { label: "Dashboard", href: "/learner/dashboard", icon: Home },
    { label: "My Tutors", href: "/learner/tutors", icon: Users },
    { label: "My Bookings", href: "/learner/bookings", icon: Calendar },
    { label: "Communities", href: "/learner/communities", icon: Users },
    { label: "Certificates", href: "/learner/certificates", icon: BookOpen },
    { label: "Wallet", href: "/learner/wallet", icon: Wallet },
    { label: "Messages", href: "/learner/messages", icon: MessageSquare },
    { label: "Video Meetings", href: "/learner/meetings", icon: Video },
    { label: "Notifications", href: "/learner/notifications", icon: BarChart3 },
    { label: "Calendar", href: "/learner/calendar", icon: Calendar },
    { divider: true },
    { label: "Settings", href: "/learner/settings", icon: Settings },
  ],

  tutor: [
    { label: "Dashboard", href: "/tutor/dashboard", icon: Home },
    { label: "My Bookings", href: "/tutor/bookings", icon: Calendar },
    { label: "My Students", href: "/tutor/students", icon: Users },
    { label: "My Listings", href: "/tutor/listings", icon: BookOpen },
    { label: "Portfolio", href: "/tutor/portfolio", icon: Briefcase },
    { label: "Communities", href: "/tutor/communities", icon: Users },
    { label: "Wallet", href: "/tutor/wallet", icon: Wallet },
    { label: "Analytics", href: "/tutor/analytics", icon: BarChart3 },
    { label: "Messages", href: "/tutor/messages", icon: MessageSquare },
    { label: "Video Meetings", href: "/tutor/meetings", icon: Video },
    { label: "Calendar", href: "/tutor/calendar", icon: Calendar },
    { divider: true },
    { label: "Settings", href: "/tutor/settings", icon: Settings },
  ],

  employer: [
    { label: "Dashboard", href: "/employer/dashboard", icon: Home },
    { label: "Find Experts", href: "/employer/experts", icon: Users },
    { label: "My Projects", href: "/employer/projects", icon: Briefcase },
    { label: "Opportunities", href: "/employer/opportunities", icon: BookOpen },
    { label: "Interviews", href: "/employer/interviews", icon: Video },
    { label: "Contracts", href: "/employer/contracts", icon: Briefcase },
    { label: "Wallet", href: "/employer/wallet", icon: Wallet },
    { label: "Reports", href: "/employer/reports", icon: BarChart3 },
    { label: "Messages", href: "/employer/messages", icon: MessageSquare },
    { label: "Calendar", href: "/employer/calendar", icon: Calendar },
    { divider: true },
    { label: "Settings", href: "/employer/settings", icon: Settings },
  ],
};

export function getSidebarItems(role: Role): SidebarItem[] {
  return BASE_ITEMS[role];
}

export function getRoleLabel(role: Role): string {
  const labels: Record<Role, string> = {
    learner: "Learner",
    tutor: "Tutor",
    employer: "Employer",
  };

  return labels[role];
}

export function isValidRole(role: string): role is Role {
  return ["learner", "tutor", "employer"].includes(role);
}