// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { LoginForm } from "@/components/auth/login-form";

// export default function LoginPage() {
//   return (
//     <main className="flex min-h-screen items-center justify-center bg-surface-bg px-4 py-12 sm:px-6">
//       <motion.div
//         initial={{ opacity: 0, y: 16 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, ease: "easeOut" }}
//         className="w-full max-w-lg rounded-lg border border-border bg-surface-card p-6 shadow-lg sm:p-10"
//       >
//         <Link href="/" className="mb-8 flex items-center gap-2">
//           <svg width="26" height="26" viewBox="0 0 60 60" aria-hidden="true">
//             <circle
//               cx="28"
//               cy="28"
//               r="14"
//               fill="none"
//               stroke="#0B117A"
//               strokeWidth="6"
//             />
//             <ellipse
//               cx="28"
//               cy="28"
//               rx="21"
//               ry="8"
//               fill="none"
//               stroke="#F76206"
//               strokeWidth="1.2"
//               strokeDasharray="2 2"
//               transform="rotate(-20 28 28)"
//             />
//             <circle cx="43" cy="21" r="2.4" fill="#F76206" />
//           </svg>
//           <span className="text-xs font-semibold tracking-wide text-primary">
//             SYMBRAZ<span className="text-accent"> ORBIT</span>
//           </span>
//         </Link>

//         <h1 className="text-2xl font-semibold text-primary sm:text-3xl">
//           Welcome back
//         </h1>
//         <p className="mt-2 text-sm text-text-secondary">
//           Sign in to your account to continue learning, teaching, or hiring.
//         </p>

//         <div className="mt-8">
//           <LoginForm />
//         </div>
//       </motion.div>
//     </main>
//   );
// }



"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-lg sm:p-10"
      >
        <Link href="/" className="mb-8 flex items-center gap-2">
          <svg
            width="26"
            height="26"
            viewBox="0 0 60 60"
            aria-hidden="true"
            className="text-gray-900"
          >
            <circle
              cx="28"
              cy="28"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
            />
            <ellipse
              cx="28"
              cy="28"
              rx="21"
              ry="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="2 2"
              transform="rotate(-20 28 28)"
            />
            <circle cx="43" cy="21" r="2.4" fill="currentColor" />
          </svg>

          <span className="text-xs font-semibold tracking-wide text-gray-900">
            Orbit
          </span>
        </Link>

        <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
          Welcome back
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Sign in to your account to continue learning, teaching, or hiring.
        </p>

        <div className="mt-8">
          <LoginForm />
        </div>
      </motion.div>
    </main>
  );
}