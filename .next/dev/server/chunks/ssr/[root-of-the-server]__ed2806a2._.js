module.exports = [
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/components/LeftSidePanel/LeftSidebar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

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
}),
"[project]/app/components/RightSidePanel/RightSidebar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// components/RightSidebar.tsx
__turbopack_context__.s([
    "default",
    ()=>RightSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function RightSidebar() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-xl shadow p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold text-purple-600 mb-3",
                        children: "Admit Cards"
                    }, void 0, false, {
                        fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                        lineNumber: 7,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "text-sm space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "SSC Admit Card"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                                lineNumber: 11,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Railway Admit Card"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                                lineNumber: 12,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                        lineNumber: 10,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                lineNumber: 6,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-xl shadow p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold text-gray-700 mb-3",
                        children: "Results"
                    }, void 0, false, {
                        fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "text-sm space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "SSC Result 2025"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                                lineNumber: 21,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "UP Police Result"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                                lineNumber: 22,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
                lineNumber: 16,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/RightSidePanel/RightSidebar.tsx",
        lineNumber: 4,
        columnNumber: 7
    }, this);
}
}),
"[project]/app/components/MainContentPanel/MainContent.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/components/MainContentPanel/MainContent.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/components/MainContentPanel/MainContent.tsx <module evaluation>", "default");
}),
"[project]/app/components/MainContentPanel/MainContent.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/components/MainContentPanel/MainContent.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/components/MainContentPanel/MainContent.tsx", "default");
}),
"[project]/app/components/MainContentPanel/MainContent.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$MainContentPanel$2f$MainContent$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/app/components/MainContentPanel/MainContent.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$MainContentPanel$2f$MainContent$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/app/components/MainContentPanel/MainContent.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$MainContentPanel$2f$MainContent$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$LeftSidePanel$2f$LeftSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/LeftSidePanel/LeftSidebar.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$RightSidePanel$2f$RightSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/RightSidePanel/RightSidebar.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$MainContentPanel$2f$MainContent$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/MainContentPanel/MainContent.tsx [app-rsc] (ecmascript)");
;
;
;
;
function Home() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: " mx-auto px-4 py-6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-12 gap-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                    className: "hidden lg:block lg:col-span-3",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$LeftSidePanel$2f$LeftSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 12,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "col-span-12 lg:col-span-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$MainContentPanel$2f$MainContent$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                    className: "hidden md:block md:col-span-4 lg:col-span-3",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$RightSidePanel$2f$RightSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 22,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ed2806a2._.js.map