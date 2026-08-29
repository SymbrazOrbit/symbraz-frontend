// import Link from "next/link";

// const columns = [
//   {
//     title: "Product",
//     links: [
//       ["How it works", "#how-it-works"],
//       ["Roles", "#roles"],
//       ["Security", "#security"],
//       ["Pricing", "/pricing"],
//     ],
//   },
//   {
//     title: "Company",
//     links: [
//       ["About", "/about"],
//       ["Contact", "/contact"],
//       ["Help center", "/help"],
//     ],
//   },
//   {
//     title: "Legal",
//     links: [
//       ["Terms", "/legal/terms"],
//       ["Privacy", "/legal/privacy"],
//       ["Code of conduct", "/legal/code-of-conduct"],
//     ],
//   },
// ];

// export function SiteFooter() {
//   return (
//     <footer className="border-t border-border bg-surface py-14">
//       <div className="mx-auto max-w-6xl px-6">
//         <div className="grid gap-10 sm:grid-cols-4">
//           <div>
//             <div className="flex items-center gap-2">
//               <svg
//                 width="26"
//                 height="26"
//                 viewBox="0 0 60 60"
//                 aria-hidden="true"
//               >
//                 <circle
//                   cx="28"
//                   cy="28"
//                   r="14"
//                   fill="none"
//                   stroke="#0B117A"
//                   strokeWidth="6"
//                 />
//                 <ellipse
//                   cx="28"
//                   cy="28"
//                   rx="21"
//                   ry="8"
//                   fill="none"
//                   stroke="#F76206"
//                   strokeWidth="1.2"
//                   strokeDasharray="2 2"
//                   transform="rotate(-20 28 28)"
//                 />
//                 <circle cx="43" cy="21" r="2.4" fill="#F76206" />
//               </svg>
//               <span className="font-display text-xs tracking-wide text-primary">
//                 SYMBRAZ<span className="text-accent">ORBIT</span>
//               </span>
//             </div>
//             <p className="mt-4 max-w-[220px] text-sm text-ink-secondary">
//               One account for learning, teaching, and hiring.
//             </p>
//           </div>

//           {columns.map((col) => (
//             <div key={col.title}>
//               <h4 className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
//                 {col.title}
//               </h4>
//               <ul className="mt-4 space-y-3">
//                 {col.links.map(([label, href]) => (
//                   <li key={label}>
//                     <Link
//                       href={href}
//                       className="text-sm text-ink-secondary transition-colors hover:text-primary"
//                     >
//                       {label}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         <div className="mt-12 border-t border-border pt-6 text-xs text-ink-secondary">
//           © {new Date().getFullYear()} Symbraz Orbit. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   );
// }


import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      ["How it works", "#how-it-works"],
      ["Roles", "#roles"],
      ["Security", "#security"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Help center", "/help"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Terms", "/legal/terms"],
      ["Privacy", "/legal/privacy"],
      ["Code of conduct", "/legal/code-of-conduct"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 sm:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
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

              <span className="font-display text-xs font-semibold tracking-wide text-gray-900">
                Orbit
              </span>
            </div>

            <p className="mt-4 max-w-[220px] text-sm text-gray-600">
              One account for learning, teaching, and hiring.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-medium uppercase tracking-wide text-gray-600">
                {col.title}
              </h4>

              <ul className="mt-4 space-y-3">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-gray-600 transition-colors hover:text-gray-900"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} Orbit. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
