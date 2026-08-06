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
// import { getRoleLabel, type Role } from "@/lib/dashboard-items";
// import { clearTokens } from "@/lib/auth/token-storage";
// import { useRouter } from "next/navigation";
// import { cn } from "@/lib/utils";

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
//     clearTokens();
//     router.push("/login");
//   }

//   return (
//     <header className="border-b border-border bg-surface-card">
//       <div className="flex h-16 items-center justify-between px-4 sm:px-6">
//         {/* Left: Menu toggle (mobile) + Logo */}
//         <div className="flex items-center gap-3">
//           <button
//             onClick={onMenuClick}
//             className="rounded-md p-2 hover:bg-surface-bg transition-colors sm:hidden"
//             aria-label="Toggle sidebar"
//           >
//             <Menu className="h-5 w-5 text-text-primary" />
//           </button>
//           <Link href="/" className="flex shrink-0 items-center gap-2">
//             <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
//               C
//             </span>
//             <span className="hidden text-xs font-semibold tracking-wide text-primary sm:inline">
//               SYMBRAZ ORBIT
//             </span>
//           </Link>
//         </div>

//         {/* Center: Search (placeholder) */}
//         <div className="hidden flex-1 mx-4 sm:flex">
//           <div className="relative w-full max-w-xs">
//             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-text-secondary" />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="h-9 w-full rounded-md border border-border bg-surface-bg pl-8 pr-3 text-sm text-text-primary placeholder-text-secondary outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
//               disabled
//             />
//           </div>
//         </div>

//         {/* Right: Actions and Profile */}
//         <div className="flex items-center gap-2 sm:gap-4">
//           {/* Wallet Balance */}
//           <div className="hidden items-center gap-2 rounded-md bg-surface-bg px-3 py-1.5 sm:flex">
//             <span className="text-xs font-medium text-text-secondary">
//               Wallet:
//             </span>
//             <span className="text-sm font-semibold text-primary">
//               ${walletBalance}
//             </span>
//           </div>

//           {/* Notifications */}
//           <button
//             className="relative flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-bg transition-colors"
//             aria-label="Notifications"
//             disabled
//           >
//             <Bell className="h-5 w-5 text-text-secondary" />
//             <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-error" />
//           </button>

//           {/* Messages */}
//           <button
//             className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-bg transition-colors"
//             aria-label="Messages"
//             disabled
//           >
//             <MessageSquare className="h-5 w-5 text-text-secondary" />
//           </button>

//           {/* Role Indicator + Switcher */}
//           <button
//             onClick={onRoleSwitchClick}
//             className="flex items-center gap-1 rounded-md bg-surface-bg px-2.5 py-1.5 text-xs font-medium text-text-primary hover:bg-border transition-colors"
//           >
//             <span className="inline-block h-2 w-2 rounded-full bg-primary" />
//             {getRoleLabel(role)}
//             <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
//           </button>

//           {/* User Menu */}
//           <div className="relative">
//             <button
//               onClick={() => setUserMenuOpen(!userMenuOpen)}
//               className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-bg transition-colors"
//               aria-label="User menu"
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
//               <div className="absolute right-0 mt-1 w-48 rounded-md border border-border bg-surface-card shadow-lg z-50">
//                 <div className="border-b border-border px-3 py-2">
//                   <p className="text-xs font-medium text-text-primary">
//                     {userDisplayName}
//                   </p>
//                   <p className="text-xs text-text-secondary">
//                     {getRoleLabel(role)} account
//                   </p>
//                 </div>
//                 <nav className="space-y-0">
//                   <a
//                     href={`/${role}/settings`}
//                     className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-bg transition-colors"
//                   >
//                     <User className="h-4 w-4" />
//                     View Profile
//                   </a>
//                   <a
//                     href={`/${role}/settings`}
//                     className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-bg transition-colors"
//                   >
//                     <Settings className="h-4 w-4" />
//                     Settings
//                   </a>
//                   <button
//                     onClick={handleLogout}
//                     className="flex w-full items-center gap-2 px-3 py-2 text-sm text-error hover:bg-error/5 transition-colors"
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

//         {/* Center: Search (placeholder) */}
//         <div className="hidden flex-1 mx-4 sm:flex">
//           <div className="relative w-full max-w-xs">
//             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-text-secondary" />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="h-9 w-full rounded-md border border-border bg-surface-bg pl-8 pr-3 text-sm text-text-primary placeholder-text-secondary outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
//               disabled
//             />
//           </div>
//         </div>

//         {/* Right: Actions and Profile */}
//         <div className="flex items-center gap-2 sm:gap-4">
//           {/* Wallet Balance */}
//           <div className="hidden items-center gap-2 rounded-md bg-surface-bg px-3 py-1.5 sm:flex">
//             <span className="text-xs font-medium text-text-secondary">
//               Wallet:
//             </span>
//             <span className="text-sm font-semibold text-primary">
//               ${walletBalance}
//             </span>
//           </div>

//           {/* Notifications */}
//           <button
//             className="relative flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-bg transition-colors"
//             aria-label="Notifications"
//             disabled
//           >
//             <Bell className="h-5 w-5 text-text-secondary" />
//             <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-error" />
//           </button>

//           {/* Messages */}
//           <button
//             className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-bg transition-colors"
//             aria-label="Messages"
//             disabled
//           >
//             <MessageSquare className="h-5 w-5 text-text-secondary" />
//           </button>

//           {/* Role Indicator + Switcher */}
//           <button
//             onClick={onRoleSwitchClick}
//             className="flex items-center gap-1 rounded-md bg-surface-bg px-2.5 py-1.5 text-xs font-medium text-text-primary hover:bg-border transition-colors"
//           >
//             <span className="inline-block h-2 w-2 rounded-full bg-primary" />
//             {getRoleLabel(role)}
//             <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
//           </button>

//           {/* User Menu */}
//           <div className="relative">
//             <button
//               onClick={() => setUserMenuOpen(!userMenuOpen)}
//               className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-bg transition-colors"
//               aria-label="User menu"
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
//               <div className="absolute right-0 mt-1 w-48 rounded-md border border-border bg-surface-card shadow-lg z-50">
//                 <div className="border-b border-border px-3 py-2">
//                   <p className="text-xs font-medium text-text-primary">
//                     {userDisplayName}
//                   </p>
//                   <p className="text-xs text-text-secondary">
//                     {getRoleLabel(role)} account
//                   </p>
//                 </div>
//                 <nav className="space-y-0">
//                   <a
//                     href={`/${role}/settings`}
//                     className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-bg transition-colors"
//                   >
//                     <User className="h-4 w-4" />
//                     View Profile
//                   </a>
//                   <a
//                     href={`/${role}/settings`}
//                     className="flex items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-bg transition-colors"
//                   >
//                     <Settings className="h-4 w-4" />
//                     Settings
//                   </a>
//                   <button
//                     onClick={handleLogout}
//                     className="flex w-full items-center gap-2 px-3 py-2 text-sm text-error hover:bg-error/5 transition-colors"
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
import { getRoleLabel, type Role } from "@/lib/dashboard-items";
import { clearTokens } from "@/lib/auth/token-storage";
import { useRouter } from "next/navigation";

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
    clearTokens();
    router.push("/login");
  }

  return (
    <header className="border-b border-border bg-surface-card">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Left: Menu toggle (mobile) + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="rounded-md p-2 transition-colors hover:bg-surface-bg sm:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5 text-text-primary" />
          </button>

          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
              C
            </span>
            <span className="hidden text-xs font-semibold tracking-wide text-primary sm:inline">
              SYMBRAZ ORBIT
            </span>
          </Link>
        </div>

        {/* Center: Search (placeholder) */}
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

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Wallet */}
          <div className="hidden items-center gap-2 rounded-md bg-surface-bg px-3 py-1.5 sm:flex">
            <span className="text-xs font-medium text-text-secondary">
              Wallet:
            </span>
            <span className="text-sm font-semibold text-primary">
              ${walletBalance}
            </span>
          </div>

          {/* Notifications */}
          <button
            disabled
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
          >
            <Bell className="h-5 w-5 text-text-secondary" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-error" />
          </button>

          {/* Messages */}
          <button
            disabled
            aria-label="Messages"
            className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-surface-bg"
          >
            <MessageSquare className="h-5 w-5 text-text-secondary" />
          </button>

          {/* Role Switcher */}
          <button
            onClick={onRoleSwitchClick}
            className="flex items-center gap-1 rounded-md bg-surface-bg px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-border"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
            {getRoleLabel(role)}
            <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
          </button>

          {/* User Menu */}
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
