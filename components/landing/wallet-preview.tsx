// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Eye, EyeOff, Wallet } from "lucide-react";

// const roleTags = ["Learner", "Tutor", "Employer"];

// const DEMO_WALLET_BALANCE = "2,180.40";

// export function WalletPreview() {
//   const [revealed, setRevealed] = useState(false);

//   return (
//     <section className="bg-surface py-16">
//       <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-80px" }}
//           transition={{ duration: 0.5 }}
//         >
//           <span className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
//             One wallet
//           </span>
//           <h2 className="mt-3 font-display text-2xl text-primary sm:text-3xl">
//             Every role shares the same wallet
//           </h2>
//           <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
//             Fiat and crypto balances, escrow, and transaction history stay
//             with your account, not your role. Switch from Tutor to Employer
//             and your balance comes with you. Your balance is only ever
//             visible to you.
//           </p>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true, margin: "-80px" }}
//           transition={{ duration: 0.5 }}
//           className="rounded-lg border border-border bg-background p-6 shadow-raised"
//         >
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2 text-sm text-ink-secondary">
//               <Wallet className="h-4 w-4" />
//               Wallet balance
//             </div>
//             <span className="rounded-full bg-primary/5 px-2 py-1 text-xs font-medium text-primary">
//               Private
//             </span>
//           </div>

//           <div className="mt-4 flex items-center gap-3">
//             <p className="font-display text-3xl text-primary">
//               {revealed ? `$${DEMO_WALLET_BALANCE}` : "••••.••"}
//             </p>
//             <button
//               type="button"
//               onClick={() => setRevealed((r) => !r)}
//               aria-pressed={revealed}
//               aria-label={revealed ? "Hide balance" : "Show balance"}
//               className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-primary hover:text-primary"
//             >
//               {revealed ? (
//                 <EyeOff className="h-3.5 w-3.5" />
//               ) : (
//                 <Eye className="h-3.5 w-3.5" />
//               )}
//               {revealed ? "Hide" : "Show balance"}
//             </button>
//           </div>

//           <div className="mt-6 flex flex-wrap gap-2">
//             {roleTags.map((tag) => (
//               <span
//                 key={tag}
//                 className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-ink-secondary"
//               >
//                 Available in {tag}
//               </span>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Wallet } from "lucide-react";

const roleTags = ["Learner", "Tutor", "Employer"];

const DEMO_WALLET_BALANCE = "2,180.40";

export function WalletPreview() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
            One wallet
          </span>

          <h2 className="mt-3 font-display text-2xl text-gray-900 sm:text-3xl">
            Every role shares the same wallet
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-600">
            Fiat and crypto balances, escrow, and transaction history stay
            with your account, not your role. Switch from Tutor to Employer
            and your balance comes with you. Your balance is only ever
            visible to you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Wallet className="h-4 w-4" />
              Wallet balance
            </div>

            <span className="rounded-full border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-gray-700">
              Private
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <p className="font-display text-3xl text-gray-900">
              {revealed ? `$${DEMO_WALLET_BALANCE}` : "••••.••"}
            </p>

            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              aria-pressed={revealed}
              aria-label={revealed ? "Hide balance" : "Show balance"}
              className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:border-gray-900 hover:text-gray-900"
            >
              {revealed ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}

              {revealed ? "Hide" : "Show balance"}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {roleTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-600"
              >
                Available in {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}