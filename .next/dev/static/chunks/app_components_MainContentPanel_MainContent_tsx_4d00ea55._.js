(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/components/MainContentPanel/MainContent.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LatestJobsFilterInfinite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-client] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hourglass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hourglass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/hourglass.js [app-client] (ecmascript) <export default as Hourglass>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/* ---------------- MOCK DATA ---------------- */ const STATES = [
    "All",
    "UP",
    "Bihar",
    "Delhi",
    "MP",
    "Maharashtra"
];
const QUALIFICATIONS = [
    "10th",
    "12th",
    "Graduate",
    "Post Graduate"
];
const ALL_JOBS = Array.from({
    length: 40
}).map(_c = (_, i)=>{
    const today = new Date();
    const closingDate = new Date();
    closingDate.setDate(today.getDate() + i % 10); // 0–9 days
    const lastDateStr = closingDate.toISOString().split("T")[0];
    return {
        id: `job-${i + 1}`,
        title: i % 3 === 0 ? `SSC CGL 2025 Notification ${i + 1}` : i % 3 === 1 ? `Railway NTPC 2025 Vacancy ${i + 1}` : `UP Police Constable 2025 Post ${i + 1}`,
        dept: i % 3 === 0 ? "SSC" : i % 3 === 1 ? "Railway" : "Police",
        state: STATES[i % (STATES.length - 1) + 1],
        posts: 2000 + i * 100,
        startDate: "Jan 2026",
        lastDate: lastDateStr,
        qualification: QUALIFICATIONS[i % QUALIFICATIONS.length]
    };
});
_c1 = ALL_JOBS;
/* ---------------- HELPERS ---------------- */ const RECENT_KEY = "recentlyViewedJobs";
const MAX_RECENT = 5;
function isClosingThisWeek(dateStr) {
    const today = new Date();
    const lastDate = new Date(dateStr);
    if (isNaN(lastDate.getTime())) return false;
    const diffDays = (lastDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= 7;
}
function DeptBadge({ dept }) {
    const map = {
        SSC: "bg-indigo-100 text-indigo-700",
        Railway: "bg-emerald-100 text-emerald-700",
        Police: "bg-orange-100 text-orange-700"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `px-2 py-0.5 rounded-md text-xs font-medium ${map[dept]}`,
        children: dept
    }, void 0, false, {
        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
        lineNumber: 83,
        columnNumber: 5
    }, this);
}
_c2 = DeptBadge;
function daysLeft(dateStr) {
    const today = new Date();
    const lastDate = new Date(dateStr);
    const diff = Math.ceil((lastDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
}
function isClosed(dateStr) {
    return daysLeft(dateStr) < 0;
}
/* ---------------- JOB CARD ---------------- */ function JobCard({ job, onClick }) {
    const urgent = isClosingThisWeek(job.lastDate);
    const remainingDays = daysLeft(job.lastDate);
    const closed = isClosed(job.lastDate);
    //const urgent = !closed && remainingDays <= 7;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].li, {
        layout: true,
        initial: {
            opacity: 0,
            y: 20
        },
        animate: {
            opacity: 1,
            y: 0
        },
        exit: {
            opacity: 0,
            y: -20
        },
        whileHover: {
            y: -6
        },
        transition: {
            duration: 0.25
        },
        className: `relative rounded-2xl border bg-white p-4 hover:shadow-xl
        ${urgent ? "border-red-300" : "border-blue-200"}`,
        onClick: onClick,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -top-4 left-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DeptBadge, {
                    dept: job.dept
                }, void 0, false, {
                    fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/jobs/${job.id}`,
                className: "block text-lg font-semibold text-gray-900 hover:text-indigo-700",
                children: job.title
            }, void 0, false, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 flex flex-wrap gap-2 text-[11px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"], {
                                size: 13
                            }, void 0, false, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 138,
                                columnNumber: 11
                            }, this),
                            " Posts: ",
                            job.posts.toLocaleString()
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 137,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                size: 13
                            }, void 0, false, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this),
                            " ",
                            job.state
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    urgent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hourglass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hourglass$3e$__["Hourglass"], {
                                size: 13
                            }, void 0, false, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 146,
                                columnNumber: 11
                            }, this),
                            " ",
                            remainingDays,
                            " days left"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rounded-full bg-green-100 px-2 py-0.5",
                        children: [
                            "Start: ",
                            job.startDate
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `flex items-center gap-1 rounded-full px-2 py-0.5
            ${urgent ? "bg-red-100 text-red-700 font-semibold" : "bg-gray-100"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                size: 13
                            }, void 0, false, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this),
                            " Last Date: ",
                            job.lastDate
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
        lineNumber: 114,
        columnNumber: 5
    }, this);
}
_c3 = JobCard;
function LatestJobsFilterInfinite() {
    _s();
    const PAGE_SIZE = 6;
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [dept, setDept] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    const [qualification, setQualification] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    const [visibleCount, setVisibleCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(PAGE_SIZE);
    /* ✅ LISTEN TO SIDEBAR QUALIFICATION */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LatestJobsFilterInfinite.useEffect": ()=>{
            const handler = {
                "LatestJobsFilterInfinite.useEffect.handler": (e)=>{
                    const q = e.detail;
                    setQualification(q);
                }
            }["LatestJobsFilterInfinite.useEffect.handler"];
            window.addEventListener("qualificationChanged", handler);
            return ({
                "LatestJobsFilterInfinite.useEffect": ()=>window.removeEventListener("qualificationChanged", handler)
            })["LatestJobsFilterInfinite.useEffect"];
        }
    }["LatestJobsFilterInfinite.useEffect"], []);
    // --- Client-safe recent jobs ---
    const [recentJobs, setRecentJobs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LatestJobsFilterInfinite.useEffect": ()=>{
            const stored = localStorage.getItem(RECENT_KEY);
            if (stored) setRecentJobs(JSON.parse(stored));
        }
    }["LatestJobsFilterInfinite.useEffect"], []);
    const addRecentJob = (job)=>{
        const existing = recentJobs.filter((j)=>j.id !== job.id);
        const updated = [
            {
                ...job,
                viewedAt: Date.now()
            },
            ...existing
        ].slice(0, MAX_RECENT);
        localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
        setRecentJobs(updated);
    };
    /* ---------------- FILTERING ---------------- */ const filteredJobs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LatestJobsFilterInfinite.useMemo[filteredJobs]": ()=>{
            return ALL_JOBS.filter({
                "LatestJobsFilterInfinite.useMemo[filteredJobs]": (job)=>{
                    const deptMatch = dept === "All" || job.dept === dept;
                    const stateMatch = state === "All" || job.state === state;
                    const qualMatch = qualification === "All" || job.qualification === qualification;
                    const searchMatch = !search || job.title.toLowerCase().includes(search.toLowerCase()) || job.state.toLowerCase().includes(search.toLowerCase());
                    return deptMatch && stateMatch && qualMatch && searchMatch;
                }
            }["LatestJobsFilterInfinite.useMemo[filteredJobs]"]);
        }
    }["LatestJobsFilterInfinite.useMemo[filteredJobs]"], [
        dept,
        state,
        qualification,
        search
    ]);
    // Client-safe closing this week count
    const [clientClosingCount, setClientClosingCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LatestJobsFilterInfinite.useEffect": ()=>{
            const count = filteredJobs.filter({
                "LatestJobsFilterInfinite.useEffect": (j)=>isClosingThisWeek(j.lastDate)
            }["LatestJobsFilterInfinite.useEffect"]).length;
            setClientClosingCount(count);
        }
    }["LatestJobsFilterInfinite.useEffect"], [
        filteredJobs
    ]);
    /* ---------------- INFINITE SCROLL ---------------- */ const visibleJobs = filteredJobs.slice(0, visibleCount);
    const hasMore = visibleCount < filteredJobs.length;
    const loaderRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const loadMore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LatestJobsFilterInfinite.useCallback[loadMore]": ()=>{
            if (hasMore) setVisibleCount({
                "LatestJobsFilterInfinite.useCallback[loadMore]": (v)=>v + PAGE_SIZE
            }["LatestJobsFilterInfinite.useCallback[loadMore]"]);
        }
    }["LatestJobsFilterInfinite.useCallback[loadMore]"], [
        hasMore
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LatestJobsFilterInfinite.useEffect": ()=>{
            if (!loaderRef.current || !hasMore) return;
            const observer = new IntersectionObserver({
                "LatestJobsFilterInfinite.useEffect": ([entry])=>entry.isIntersecting && loadMore()
            }["LatestJobsFilterInfinite.useEffect"], {
                rootMargin: "120px"
            });
            observer.observe(loaderRef.current);
            return ({
                "LatestJobsFilterInfinite.useEffect": ()=>observer.disconnect()
            })["LatestJobsFilterInfinite.useEffect"];
        }
    }["LatestJobsFilterInfinite.useEffect"], [
        loadMore,
        hasMore
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LatestJobsFilterInfinite.useEffect": ()=>setVisibleCount(PAGE_SIZE)
    }["LatestJobsFilterInfinite.useEffect"], [
        dept,
        state,
        search,
        qualification
    ]);
    /* ---------------- RENDER ---------------- */ return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mx-auto max-w-6xl space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl font-bold",
                        children: "Latest Government Jobs"
                    }, void 0, false, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 255,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full bg-indigo-50 px-4 py-1.5 text-sm text-indigo-700",
                                children: [
                                    filteredJobs.length,
                                    " jobs available"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 257,
                                columnNumber: 11
                            }, this),
                            clientClosingCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full bg-red-50 px-4 py-1.5 text-sm text-red-700 font-medium",
                                children: [
                                    "⏰ ",
                                    clientClosingCount,
                                    " jobs closing this week"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 261,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 256,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 254,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 gap-3 md:grid-cols-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative md:col-span-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                className: "absolute left-3 top-3 text-gray-400",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 271,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: search,
                                onChange: (e)=>setSearch(e.target.value),
                                placeholder: "Search post, department, state",
                                className: "w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            }, void 0, false, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 272,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 270,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: state,
                        onChange: (e)=>setState(e.target.value),
                        className: "rounded-xl border px-4 py-2.5 text-sm",
                        children: STATES.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: s,
                                children: s === "All" ? "All States" : s
                            }, s, false, {
                                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                                lineNumber: 285,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 279,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2",
                children: [
                    "All",
                    "SSC",
                    "Railway",
                    "Police"
                ].map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setDept(d),
                        className: `rounded-full px-4 py-1.5 text-sm font-medium transition
              ${dept === d ? "bg-indigo-600 text-white" : "bg-gray-100 hover:bg-indigo-100"}`,
                        children: d
                    }, d, false, {
                        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                        lineNumber: 295,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].ul, {
                layout: true,
                className: "grid grid-cols-1 gap-4 md:grid-cols-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    children: visibleJobs.map((job)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(JobCard, {
                            job: job,
                            onClick: ()=>addRecentJob({
                                    id: job.id,
                                    title: job.title,
                                    dept: job.dept
                                })
                        }, job.id, false, {
                            fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                            lineNumber: 310,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                    lineNumber: 308,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 307,
                columnNumber: 7
            }, this),
            hasMore && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: loaderRef,
                className: "py-6 text-center text-sm text-gray-500",
                children: "Loading more jobs…"
            }, void 0, false, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 321,
                columnNumber: 9
            }, this),
            !hasMore && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center text-sm text-gray-400",
                children: "🎉 No more jobs"
            }, void 0, false, {
                fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
                lineNumber: 326,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/MainContentPanel/MainContent.tsx",
        lineNumber: 252,
        columnNumber: 5
    }, this);
}
_s(LatestJobsFilterInfinite, "6p+fX3OV3gapTctrkSBgZCTynes=");
_c4 = LatestJobsFilterInfinite;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "ALL_JOBS$Array.from({ length: 40 }).map");
__turbopack_context__.k.register(_c1, "ALL_JOBS");
__turbopack_context__.k.register(_c2, "DeptBadge");
__turbopack_context__.k.register(_c3, "JobCard");
__turbopack_context__.k.register(_c4, "LatestJobsFilterInfinite");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_components_MainContentPanel_MainContent_tsx_4d00ea55._.js.map