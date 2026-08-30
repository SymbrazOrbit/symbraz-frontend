// "use client";

// import Link from "next/link";
// import {
//   Bell,
//   MessageSquare,
//   Search,
//   ChevronDown,
//   LogOut,
//   Settings,
//   User,
//   Menu,
// } from "lucide-react";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { getRoleLabel, type Role } from "@/lib/dashboard-items";
// import { clearAuthState } from "@/lib/auth/token-storage";

// interface TopNavProps {
//   role: Role;
//   userDisplayName?: string;
//   userPhotoUrl?: string;
//   walletBalance?: string;
//   onRoleSwitchClick?: () => void;
//   onMenuClick?: () => void;
// }

// export function TopNav({
//   role,
//   userDisplayName = "User",
//   userPhotoUrl,
//   walletBalance = "0.00",
//   onRoleSwitchClick,
//   onMenuClick,
// }: TopNavProps) {
//   const [userMenuOpen, setUserMenuOpen] = useState(false);
//   const router = useRouter();

//   function handleLogout() {
//     clearAuthState();
//     router.push("/login");
//   }

//   return (
//     <header className="border-b border-border bg-surface-card">
//       <div className="flex h-16 items-center justify-between px-4 sm:px-6">
//         {/* Left */}
//         <div className="flex items-center gap-3">
//           <button
//             onClick={onMenuClick}
//             aria-label="Toggle sidebar"
//             className="rounded-md p-2 transition-colors hover:bg-surface-bg sm:hidden"
//           >
//             <Menu className="h-5 w-5 text-text-primary" />
//           </button>

//           <Link href="/" className="flex shrink-0 items-center gap-2">
//             <svg width="26" height="26" viewBox="0 0 60 60" aria-hidden="true">
//             <circle cx="28" cy="28" r="14" fill="none" stroke="#0B117A" strokeWidth="6" />
//             <ellipse cx="28" cy="28" rx="21" ry="8" fill="none" stroke="#F76206" strokeWidth="1.2" strokeDasharray="2 2" transform="rotate(-20 28 28)" />
//             <circle cx="43" cy="21" r="2.4" fill="#F76206" />
//           </svg>

//             <span className="hidden text-xs font-semibold tracking-wide text-primary sm:inline">
//               SYMBRAZ ORBIT
//             </span>
//           </Link>
//         </div>

//         {/* Search */}
//         <div className="mx-4 hidden flex-1 sm:flex">
//           <div className="relative w-full max-w-xs">
//             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-text-secondary" />

//             <input
//               type="text"
//               placeholder="Search..."
//               disabled
//               className="h-9 w-full rounded-md border border-border bg-surface-bg pl-8 pr-3 text-sm text-text-primary placeholder:text-text-secondary outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
//             />
//           </div>
//         </div>

//         {/* Right */}
//         <div className="flex items-center gap-2 sm:gap-4">
//           <div className="hidden items-center gap-2 rounded-md bg-surface-bg px-3 py-1.5 sm:flex">
//             <span className="text-xs font-medium text-text-secondary">
//               Wallet:
//             </span>

//             <span className="text-sm font-semibold text-primary">
//               ${walletBalance}
//             </span>
//           </div>

//           <button
//             disabled
//             aria-label="Notifications"
//             className="relative flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
//           >
//             <Bell className="h-5 w-5 text-text-secondary" />
//             <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-error" />
//           </button>

//           <button
//             disabled
//             aria-label="Messages"
//             className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
//           >
//             <MessageSquare className="h-5 w-5 text-text-secondary" />
//           </button>

//           <button
//             onClick={onRoleSwitchClick}
//             className="flex items-center gap-1 rounded-md bg-surface-bg px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-border"
//           >
//             <span className="inline-block h-2 w-2 rounded-full bg-primary" />
//             {getRoleLabel(role)}
//             <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
//           </button>

//           <div className="relative">
//             <button
//               onClick={() => setUserMenuOpen((prev) => !prev)}
//               aria-label="User menu"
//               className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
//             >
//               {userPhotoUrl ? (
//                 <img
//                   src={userPhotoUrl}
//                   alt={userDisplayName}
//                   className="h-8 w-8 rounded-full object-cover"
//                 />
//               ) : (
//                 <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
//                   {userDisplayName.charAt(0).toUpperCase()}
//                 </div>
//               )}
//             </button>

//             {userMenuOpen && (
//               <div className="absolute right-0 z-50 mt-1 w-48 rounded-md border border-border bg-surface-card shadow-lg">
//                 <div className="border-b border-border px-3 py-2">
//                   <p className="text-xs font-medium text-text-primary">
//                     {userDisplayName}
//                   </p>

//                   <p className="text-xs text-text-secondary">
//                     {getRoleLabel(role)} account
//                   </p>
//                 </div>

//                 <nav>
//                   <Link
//                     href={`/${role}/profile`}
//                     className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary transition-colors hover:bg-surface-bg"
//                   >
//                     <User className="h-4 w-4" />
//                     View Profile
//                   </Link>

//                   <Link
//                     href={`/${role}/settings`}
//                     className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary transition-colors hover:bg-surface-bg"
//                   >
//                     <Settings className="h-4 w-4" />
//                     Settings
//                   </Link>

//                   <button
//                     onClick={handleLogout}
//                     className="flex w-full items-center gap-2 px-3 py-2 text-sm text-error transition-colors hover:bg-error/5"
//                   >
//                     <LogOut className="h-4 w-4" />
//                     Logout
//                   </button>
//                 </nav>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }


"use client";

import Link from "next/link";
import {
  Bell,
  MessageSquare,
  Search,
  ChevronDown,
  LogOut,
  Settings,
  User,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getRoleLabel, type Role } from "@/lib/dashboard-items";
import { clearAuthState } from "@/lib/auth/token-storage";

interface TopNavProps {
  role: Role;
  userDisplayName?: string;
  userPhotoUrl?: string;
  walletBalance?: string;
  onRoleSwitchClick?: () => void;
  onMenuClick?: () => void;
}

export function TopNav({
  role,
  userDisplayName = "User",
  userPhotoUrl,
  walletBalance = "0.00",
  onRoleSwitchClick,
  onMenuClick,
}: TopNavProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const router = useRouter();

  function handleLogout() {
    clearAuthState();
    router.push("/login");
  }

  return (
    <header className="border-b border-border bg-surface-card">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            aria-label="Toggle sidebar"
            className="rounded-md p-2 transition-colors hover:bg-surface-bg sm:hidden"
          >
            <Menu className="h-5 w-5 text-text-primary" />
          </button>

          <Link href="/" className="flex shrink-0 items-center gap-2">
            <svg
              width="26"
              height="26"
              viewBox="0 0 60 60"
              aria-hidden="true"
            >
              <circle
                cx="28"
                cy="28"
                r="14"
                fill="none"
                stroke="#0B117A"
                strokeWidth="6"
              />
              <ellipse
                cx="28"
                cy="28"
                rx="21"
                ry="8"
                fill="none"
                stroke="#F76206"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                transform="rotate(-20 28 28)"
              />
              <circle
                cx="43"
                cy="21"
                r="2.4"
                fill="#F76206"
              />
            </svg>

            <span className="hidden text-xs font-semibold tracking-wide text-primary sm:inline">
              Orbit
            </span>
          </Link>
        </div>

        {/* Search */}
        <div className="mx-4 hidden flex-1 sm:flex">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-text-secondary" />

            <input
              type="text"
              placeholder="Search..."
              disabled
              className="h-9 w-full rounded-md border border-border bg-surface-bg pl-8 pr-3 text-sm text-text-primary placeholder:text-text-secondary outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-2 rounded-md bg-surface-bg px-3 py-1.5 sm:flex">
            <span className="text-xs font-medium text-text-secondary">
              Wallet:
            </span>

            <span className="text-sm font-semibold text-primary">
              ${walletBalance}
            </span>
          </div>

          <button
            disabled
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
          >
            <Bell className="h-5 w-5 text-text-secondary" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-error" />
          </button>

          <button
            disabled
            aria-label="Messages"
            className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
          >
            <MessageSquare className="h-5 w-5 text-text-secondary" />
          </button>

          <button
            onClick={onRoleSwitchClick}
            className="flex items-center gap-1 rounded-md bg-surface-bg px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-border"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
            {getRoleLabel(role)}
            <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
          </button>

          <div className="relative">
            <button
              onClick={() => setUserMenuOpen((prev) => !prev)}
              aria-label="User menu"
              className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
            >
              {userPhotoUrl ? (
                <img
                  src={userPhotoUrl}
                  alt={userDisplayName}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                  {userDisplayName.charAt(0).toUpperCase()}
                </div>
              )}
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 z-50 mt-1 w-48 rounded-md border border-border bg-surface-card shadow-lg">
                <div className="border-b border-border px-3 py-2">
                  <p className="text-xs font-medium text-text-primary">
                    {userDisplayName}
                  </p>

                  <p className="text-xs text-text-secondary">
                    {getRoleLabel(role)} account
                  </p>
                </div>

                <nav>
                  <Link
                    href={`/${role}/profile`}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary transition-colors hover:bg-surface-bg"
                  >
                    <User className="h-4 w-4" />
                    View Profile
                  </Link>

                  <Link
                    href={`/${role}/settings`}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary transition-colors hover:bg-surface-bg"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-error transition-colors hover:bg-error/5"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}