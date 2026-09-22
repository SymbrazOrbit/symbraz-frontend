import type { ReactNode } from "react";
import DashboardLayout from "./dashboard/layout-client";

export function generateStaticParams() {
  return [
    { role: "learner" },
    { role: "tutor" },
    { role: "employer" },
  ];
}

export default function RoleLayout({ children }: { children: ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}