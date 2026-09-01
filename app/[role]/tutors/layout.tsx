import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/shell";

export default function TutorDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <DashboardShell showSidebar={false}>{children}</DashboardShell>;
}