import { DashboardShell } from "@/components/dashboard/shell";

export default function TutorDetailLayout({ children }) {
  return <DashboardShell showSidebar={false}>{children}</DashboardShell>;
}
