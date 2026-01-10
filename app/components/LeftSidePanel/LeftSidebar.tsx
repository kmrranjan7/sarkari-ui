// "use client";

// import { useState, UIEvent } from "react";

// /* ================= TYPES ================= */

// export type LinkItem = {
//   label: string;
//   href: string;
//   dept?: "SSC" | "Railway" | "Police" | "State" | "Other";
//   updated?: string;
// };

// export type RightPanelProps = {
//   mode?: "tabs" | "dual";
// };

// /* ================= MOCK DATA ================= */

// const ADMIT_DATA: LinkItem[] = Array.from({ length: 30 }).map((_, i) => ({
//   label: `SSC / Railway Admit Card ${i + 1}`,
//   href: "#",
//   dept: i % 2 === 0 ? "SSC" : "Railway",
//   updated: `Dec ${10 + i}, 2025`,
// }));

// const RESULT_DATA: LinkItem[] = Array.from({ length: 30 }).map((_, i) => ({
//   label: `Govt Exam Result ${i + 1}`,
//   href: "#",
//   dept: i % 2 === 0 ? "SSC" : "Police",
//   updated: `Nov ${10 + i}, 2025`,
// }));

// /* ================= COLOR VARIANTS ================= */

// const VARIANT_UI = {
//   admit: {
//     border: "border-violet-300",
//     bg: "bg-violet-500",
//     title: "text-white",
//     hint: "text-blue-400",
//   },
//   result: {
//     border: "border-slate-300",
//     bg: "bg-slate-500",
//     title: "text-white",
//     hint: "text-blue-400",
//   },
// };

// /* ================= HELPERS ================= */

// function DeptBadge({ dept }: { dept?: LinkItem["dept"] }) {
//   if (!dept) return null;

//   const map = {
//     SSC: "bg-indigo-100 text-indigo-700",
//     Railway: "bg-emerald-100 text-emerald-700",
//     Police: "bg-orange-100 text-orange-700",
//     State: "bg-sky-100 text-sky-700",
//     Other: "bg-gray-100 text-gray-700",
//   };

//   return (
//     <span className={`px-2 py-0.5 rounded-md text-[11px] ${map[dept]}`}>
//       {dept}
//     </span>
//   );
// }

// function LinkRow({ item }: { item: LinkItem }) {
//   return (
//     <li className="rounded-lg px-2 py-2 hover:bg-gray-50 transition">
//       <a href={item.href} className="text-sm font-medium text-black-700">
//         {item.label}
//       </a>

//       <div className="mt-0.5 flex items-center gap-2 text-[11px] text-gray-500">
//         <span>Updated: {item.updated}</span>
//         <DeptBadge dept={item.dept} />
//       </div>
//     </li>
//   );
// }

// /* ================= SCROLLABLE BOX ================= */

// function ScrollBox({
//   title,
//   items,
//   onScroll,
//   variant,
//   viewAllHref,
//   viewAllLabel,
// }: {
//   title: string;
//   items: LinkItem[];
//   onScroll: (e: UIEvent<HTMLUListElement>) => void;
//   variant: "admit" | "result";
//   viewAllHref?: string;
//   viewAllLabel?: string;
// }) {
//   const ui = VARIANT_UI[variant];

//   return (
//     <section
//       className={`relative border-l-4 overflow-hidden rounded-2xl ${ui.border} bg-white shadow-sm`}
//     >
//    {/* <section className={`relative overflow-hidden rounded-2xl ${ui.border} bg-white shadow-sm`}> */}
//       {/* Sticky Header */}
//       <div className={`sticky top-0 z-10 px-4 py-3 ${ui.bg}`}>
//   <div className="flex items-center justify-between">
//     <h3 className={`text-sm font-semibold ${ui.title}`}>
//       {title}
//     </h3>

// {/* ----------view all animation */}
//     {viewAllHref && (
//   <a
//     href={viewAllHref}
//     className="
//       group inline-flex items-center gap-1
//       text-xs font-medium text-white/90
//       transition-all duration-200
//       hover:text-white
//       focus:outline-none
//       focus-visible:ring-2 focus-visible:ring-white/60
//       rounded
//     "
//   >
//     <span className="relative">
//       {viewAllLabel ?? "View All →"}
//       {/* underline animation */}
//       <span
//         className="
//           absolute left-0 -bottom-0.5 h-[1px] w-full
//           origin-left scale-x-0 bg-white
//           transition-transform duration-200
//           group-hover:scale-x-100
//         "
//       />
//     </span>

//     {/* arrow animation */}
//     <span
//       className="
//         inline-block translate-x-0
//         transition-transform duration-200
//         group-hover:translate-x-1
//       "
//     >
//       →
//     </span>
//   </a>
// )}
//   </div>
// </div>

//       {/* Scroll Area */}
//       <ul
//         onScroll={onScroll}
//         className="mt-2 max-h-[380px] space-y-0 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300"
//       >
//         {items.map((item, i) => (
//           <LinkRow key={`${item.label}-${i}`} item={item} />
//           // <LinkRow key={i} item={item} />
//         ))}
//       </ul>

//       {/* Scroll Hint */}
//       <p className={`mt-2 text-center text-[11px] ${ui.hint}`}>
//         Scroll to load more ↓
//       </p>
//     </section>
//   );
// }

// /* ================= MAIN COMPONENT ================= */

// export default function RightPanel({ mode = "tabs" }: RightPanelProps) {
//   const PAGE_SIZE = 10;

//   const [tab, setTab] = useState<"admit" | "result">("admit");
//   const [admitPage, setAdmitPage] = useState(1);
//   const [resultPage, setResultPage] = useState(1);

//   const admitVisible = ADMIT_DATA.slice(0, admitPage * PAGE_SIZE);
//   const resultVisible = RESULT_DATA.slice(0, resultPage * PAGE_SIZE);

//   const handleScroll =
//     (type: "admit" | "result") =>
//     (e: UIEvent<HTMLUListElement>) => {
//       const el = e.currentTarget;
//       if (el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
//         if (type === "admit") setAdmitPage((p) => p + 1);
//         if (type === "result") setResultPage((p) => p + 1);
//       }
//     };

//   /* ===== Dual Mode ===== */
//   if (mode === "dual") {
//     return (
//       <aside className="space-y-4">
//         <ScrollBox
//   title="Admit Cards"
//   items={admitVisible}
//   onScroll={handleScroll("admit")}
//   variant="admit"
//   viewAllHref="/admit"
//   viewAllLabel="View All Admit Cards "
// />
//         <ScrollBox
//           title="Results"
//           items={resultVisible}
//           onScroll={handleScroll("result")}
//           variant="result"
//           viewAllHref="/result"
//   viewAllLabel="View All Result "
//         />
//       </aside>
//     );
//   }

//   /* ===== Tabs Mode ===== */
//   return (
//     <aside className="space-y-4">
//       {/* Tabs */}
//       <div className="grid grid-cols-2 gap-2 rounded-xl border bg-white p-2 shadow-sm">
//         <button
//           onClick={() => setTab("admit")}
//           className={`rounded-lg px-3 py-2 text-sm ${
//             tab === "admit"
//               ? "bg-pink-600 text-white"
//               : "bg-gray-50 text-gray-700"
//           }`}
//         >
//           Admit Cards
//         </button>
//         <button
//           onClick={() => setTab("result")}
//           className={`rounded-lg px-3 py-2 text-sm ${
//             tab === "result"
//               ? "bg-emerald-600 text-white"
//               : "bg-gray-50 text-gray-700"
//           }`}
//         >
//           Results
//         </button>
//       </div>

//       {tab === "admit" ? (
//   <ScrollBox
//     title="Latest Admit Cards"
//     items={admitVisible}
//     onScroll={handleScroll("admit")}
//     variant="admit"
//     viewAllHref="/admit"
//     viewAllLabel="View All Admit Cards"
//   />
// ) : (
//   <ScrollBox
//     title="Recent Results"
//     items={resultVisible}
//     onScroll={handleScroll("result")}
//     variant="result"
//     viewAllHref="/result"
//     viewAllLabel="View All Result"
//   />
// )}
//     </aside>
//   );
// }