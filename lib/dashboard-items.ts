import {
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  Home,
  MessageSquare,
  Settings,
  ShieldCheck,
  Users,
  Video,
  Wallet,
} from "lucide-react";

export type Role = "learner" | "tutor" | "employer";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  divider?: false;
  comingSoon?: boolean; // page not built yet - render disabled, no prefetch
};

type DividerItem = {
  divider: true;
};

export type SidebarItem = NavItem | DividerItem;

function buildItems(role: Role): SidebarItem[] {
  const base = `/${role}`;

  const shared: SidebarItem[] = [
    { label: "Dashboard", href: `${base}/dashboard`, icon: Home },
  ];

  const roleSpecific: Record<Role, SidebarItem[]> = {
    learner: [
      {
        label: "My Tutors",
        href: `${base}/tutors`,
        icon: Users,
        comingSoon: true,
      },
      {
        label: "My Bookings",
        href: "/learner/bookings",
        icon: Calendar,
      },
      {
        label: "Wallet",
        href: `${base}/wallet`,
        icon: Wallet,
        comingSoon: true,
      },
      {
        label: "Messages",
        href: `${base}/messages`,
        icon: MessageSquare,
        comingSoon: true,
      },
      {
        label: "Video Meetings",
        href: `${base}/meetings`,
        icon: Video,
        comingSoon: true,
      },
      {
        label: "Calendar",
        href: `${base}/calendar`,
        icon: Calendar,
        comingSoon: true,
      },
    ],
    tutor: [
      {
        label: "My Bookings",
        href: `${base}/bookings`,
        icon: Calendar,
      },
      {
        label: "My Students",
        href: `${base}/students`,
        icon: Users,
      },
      {
        label: "My Listings",
        href: `${base}/listings`,
        icon: BookOpen,
      },
      {
        label: "Verification",
        href: `${base}/verification`,
        icon: ShieldCheck,
      },
      {
        label: "Portfolio",
        href: `${base}/portfolio`,
        icon: Briefcase,
        comingSoon: true,
      },
      {
        label: "Communities",
        href: `${base}/communities`,
        icon: Users,
        comingSoon: true,
      },
      {
        label: "Wallet",
        href: `${base}/wallet`,
        icon: Wallet,
        comingSoon: true,
      },
      {
        label: "Browse Opportunities",
        href: `${base}/opportunities`,
        icon: Briefcase,
      },
      {
        label: "Analytics",
        href: `${base}/analytics`,
        icon: BarChart3,
        comingSoon: true,
      },
      {
        label: "Messages",
        href: `${base}/messages`,
        icon: MessageSquare,
        comingSoon: true,
      },
      {
        label: "Video Meetings",
        href: `${base}/meetings`,
        icon: Video,
        comingSoon: true,
      },
      {
        label: "Calendar",
        href: `${base}/calendar`,
        icon: Calendar,
        comingSoon: true,
      },
    ],
    employer: [
      {
        label: "Find Experts",
        href: `${base}/experts`,
        icon: Users,
        comingSoon: true,
      },
      {
        label: "My Projects",
        href: `${base}/projects`,
        icon: Briefcase,
        comingSoon: true,
      },
      {
        label: "Opportunities",
        href: `${base}/opportunities`,
        icon: BookOpen,
        comingSoon: false,
      },
      {
        label: "Interviews",
        href: `${base}/interviews`,
        icon: Video,
        comingSoon: true,
      },
      {
        label: "Contracts",
        href: `${base}/contracts`,
        icon: Briefcase,
        comingSoon: true,
      },
      {
        label: "Wallet",
        href: `${base}/wallet`,
        icon: Wallet,
        comingSoon: true,
      },
      {
        label: "Reports",
        href: `${base}/reports`,
        icon: BarChart3,
        comingSoon: true,
      },
      {
        label: "Messages",
        href: `${base}/messages`,
        icon: MessageSquare,
        comingSoon: true,
      },
      {
        label: "Calendar",
        href: `${base}/calendar`,
        icon: Calendar,
        comingSoon: true,
      },
    ],
  };

  return [
    ...shared,
    ...roleSpecific[role],
    { divider: true },
    { label: "Profile", href: `${base}/profile`, icon: Users },
    { label: "Settings", href: `${base}/settings`, icon: Settings },
  ];
}

export function getSidebarItems(role: Role): SidebarItem[] {
  return buildItems(role);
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
