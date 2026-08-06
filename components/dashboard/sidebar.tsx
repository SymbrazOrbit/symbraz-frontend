// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { X } from "lucide-react";
// import { getSidebarItems, type Role } from "@/lib/dashboard-items";
// import { cn } from "@/lib/utils";

// interface SidebarProps {
//   role: Role;
//   isOpen: boolean;
//   onClose: () => void;
// }

// export function Sidebar({ role, isOpen, onClose }: SidebarProps) {
//   const pathname = usePathname();
//   const items = getSidebarItems(role);

//   const isActive = (href: string) => {
//     return pathname === href || pathname.startsWith(href + "/");
//   };

//   return (
//     <>
//       {/* Mobile overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-black/50 sm:hidden"
//           onClick={onClose}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={cn(
//           "fixed left-0 top-16 z-40 h-[calc(100vh-64px)] w-64 border-r border-border bg-surface-card transition-transform sm:relative sm:top-0 sm:translate-x-0",
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         )}
//       >
//         <div className="flex flex-col h-full">
//           {/* Close button (mobile only) */}
//           <div className="flex justify-end p-4 sm:hidden">
//             <button
//               onClick={onClose}
//               className="text-text-secondary hover:text-text-primary"
//               aria-label="Close sidebar"
//             >
//               <X className="h-5 w-5" />
//             </button>
//           </div>

//           {/* Navigation */}
//           <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
//             {items.map((item) => {
//               if (item.divider) {
//                 return (
//                   <div key={`divider-${item.label}`} className="my-2 border-t border-border" />
//                 );
//               }

//               const Icon = item.icon;
//               const active = isActive(item.href);

//               return (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   onClick={() => onClose()}
//                   className={cn(
//                     "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
//                     active
//                       ? "bg-primary/10 text-primary"
//                       : "text-text-primary hover:bg-surface-bg"
//                   )}
//                 >
//                   <Icon className="h-5 w-5 shrink-0" />
//                   <span className="truncate">{item.label}</span>
//                 </Link>
//               );
//             })}
//           </nav>
//         </div>
//       </aside>
//     </>
//   );
// }


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { getSidebarItems, type Role } from "@/lib/dashboard-items";
import { cn } from "@/lib/utils";

interface SidebarProps {
  role: Role;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ role, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const items = getSidebarItems(role);

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 sm:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-16 z-40 h-[calc(100vh-64px)] w-64 border-r border-border bg-surface-card transition-transform sm:relative sm:top-0 sm:h-screen sm:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Close button (mobile only) */}
          <div className="flex justify-end p-4 sm:hidden">
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
            {items.map((item, index) => {
              if (item.divider) {
                return (
                  <div
                    key={`divider-${index}`}
                    className="my-2 border-t border-border"
                  />
                );
              }

              const Icon = item.icon!;
              const active = isActive(item.href!);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-text-primary hover:bg-surface-bg"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
