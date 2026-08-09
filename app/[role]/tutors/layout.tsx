// import { DashboardShell } from "@/components/dashboard/shell";

// export default function TutorDetailLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return <DashboardShell>{children}</DashboardShell>;
// }

import { DashboardShell } from "@/components/dashboard/shell";

export default function TutorDetailLayout({ children }) {
  return <DashboardShell showSidebar={false}>{children}</DashboardShell>;
}
