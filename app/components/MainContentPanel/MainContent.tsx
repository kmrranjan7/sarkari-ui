"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Briefcase, Clock, Hourglass } from "lucide-react";

/* ---------------- TYPES ---------------- */
type Dept = "All" | "SSC" | "Railway" | "Police";
type Qualification = "All" | "10th" | "12th" | "Graduate" | "Post Graduate";

type JobItem = {
  id: string;
  title: string;
  dept: Exclude<Dept, "All">;
  state: string;
  posts: number;
  startDate: string;
  lastDate: string;
  qualification: Exclude<Qualification, "All">;
};

export type StoredJob = {
  id: string;
  title: string;
  dept: "SSC" | "Railway" | "Police" | "State" | "Other";
  viewedAt: number;
};

/* ---------------- MOCK DATA ---------------- */
const STATES = ["All", "UP", "Bihar", "Delhi", "MP", "Maharashtra"] as const;
type StateFilter = typeof STATES[number];

const QUALIFICATIONS: Exclude<Qualification, "All">[] = [
  "10th",
  "12th",
  "Graduate",
  "Post Graduate",
];

const ALL_JOBS: JobItem[] = Array.from({ length: 40 }).map((_, i) => {
  const today = new Date();
  const closingDate = new Date();
  closingDate.setDate(today.getDate() + (i % 10)); // 0–9 days
  const lastDateStr = closingDate.toISOString().split("T")[0];

  return {
    id: `job-${i + 1}`,
    title:
      i % 3 === 0
        ? `SSC CGL 2025 Notification ${i + 1}`
        : i % 3 === 1
        ? `Railway NTPC 2025 Vacancy ${i + 1}`
        : `UP Police Constable 2025 Post ${i + 1}`,
    dept: i % 3 === 0 ? "SSC" : i % 3 === 1 ? "Railway" : "Police",
    state: STATES[(i % (STATES.length - 1)) + 1],
    posts: 2000 + i * 100,
    startDate: "Jan 2026",
    lastDate: lastDateStr,
    qualification: QUALIFICATIONS[i % QUALIFICATIONS.length],
  };
});

/* ---------------- HELPERS ---------------- */
const RECENT_KEY = "recentlyViewedJobs";
const MAX_RECENT = 5;

function isClosingThisWeek(dateStr: string) {
  const today = new Date();
  const lastDate = new Date(dateStr);
  if (isNaN(lastDate.getTime())) return false;
  const diffDays = (lastDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= 7;
}

function DeptBadge({ dept }: { dept: string }) {
  const map: Record<string, string> = {
    SSC: "bg-indigo-100 text-indigo-700",
    Railway: "bg-emerald-100 text-emerald-700",
    Police: "bg-orange-100 text-orange-700",
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${map[dept]}`}>
      {dept}
    </span>
  );
}

function daysLeft(dateStr: string) {
  const today = new Date();
  const lastDate = new Date(dateStr);
  const diff = Math.ceil(
    (lastDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff;
}
function isClosed(dateStr: string) {
  return daysLeft(dateStr) < 0;
}

/* ---------------- JOB CARD ---------------- */
function JobCard({
  job,
  onClick,
}: {
  job: JobItem;
  onClick?: () => void;
}) {
   const urgent = isClosingThisWeek(job.lastDate);
   const remainingDays = daysLeft(job.lastDate);
   const closed = isClosed(job.lastDate);
   //const urgent = !closed && remainingDays <= 7;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className={`relative rounded-2xl border bg-white p-4 hover:shadow-xl
        ${urgent ? "border-red-300" : "border-blue-200"}`}
      onClick={onClick}
    >
      <div className="absolute -top-4 left-3">
        <DeptBadge dept={job.dept} />
      </div>

      <Link
        href={`/jobs/${job.id}`}
        className="block text-lg font-semibold text-gray-900 hover:text-indigo-700"
      >
        {job.title}
      </Link>

      <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
        <span className="flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5">
          <Briefcase size={13} /> Posts: {job.posts.toLocaleString()}
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={13} /> {job.state}
        </span>

        {urgent && (
        <span className="flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5">
          <Hourglass size={13} /> {remainingDays} days left
        </span>
        )}
        <span className="rounded-full bg-green-100 px-2 py-0.5">
          Start: {job.startDate}
        </span>
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-0.5
            ${urgent ? "bg-red-100 text-red-700 font-semibold" : "bg-gray-100"}`}
        >
          <Clock size={13} /> Last Date: {job.lastDate}
        </span>
        {/* 👉 VIEW DETAILS BUTTON */}
        {/* <div className="mt-1 flex justify-end">
  <Link
    href={`/jobs/${job.id}`}
    onClick={(e) => e.stopPropagation()}
    className="text-[11px] text-indigo-700 hover:text-indigo-800 font-medium opacity-80 hover:opacity-100 transition"
  >
    View details →
  </Link>
</div> */}
      </div>
    </motion.li>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */
export default function LatestJobsFilterInfinite() {
  const PAGE_SIZE = 6;

  const [search, setSearch] = useState("");
  const [dept, setDept] = useState<Dept>("All");
  const [qualification, setQualification] = useState<Qualification>("All");
  const [state, setState] = useState<StateFilter>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  /* ✅ LISTEN TO SIDEBAR QUALIFICATION */
  useEffect(() => {
    const handler = (e: Event) => {
      const q = (e as CustomEvent<string>).detail;
      setQualification(q as Qualification);
    };
    window.addEventListener("qualificationChanged", handler);
    return () =>
      window.removeEventListener("qualificationChanged", handler);
  }, []);

  // --- Client-safe recent jobs ---
  const [recentJobs, setRecentJobs] = useState<StoredJob[]>([]);
  useEffect(() => {
    const stored = localStorage.getItem(RECENT_KEY);
    if (stored) setRecentJobs(JSON.parse(stored));
  }, []);

  const addRecentJob = (job: Omit<StoredJob, "viewedAt">) => {
    const existing = recentJobs.filter((j) => j.id !== job.id);
    const updated: StoredJob[] = [{ ...job, viewedAt: Date.now() }, ...existing].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    setRecentJobs(updated);
  };

  /* ---------------- FILTERING ---------------- */
  const filteredJobs = useMemo(() => {
    return ALL_JOBS.filter((job) => {
      const deptMatch = dept === "All" || job.dept === dept;
      const stateMatch = state === "All" || job.state === state;
      const qualMatch = qualification === "All" || job.qualification === qualification;
      const searchMatch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.state.toLowerCase().includes(search.toLowerCase());
      return deptMatch && stateMatch && qualMatch && searchMatch;
    });
  }, [dept, state, qualification, search]);

  // Client-safe closing this week count
  const [clientClosingCount, setClientClosingCount] = useState(0);
  useEffect(() => {
    const count = filteredJobs.filter((j) => isClosingThisWeek(j.lastDate)).length;
    setClientClosingCount(count);
  }, [filteredJobs]);

  /* ---------------- INFINITE SCROLL ---------------- */
  const visibleJobs = filteredJobs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredJobs.length;

  const loaderRef = useRef<HTMLDivElement | null>(null);
  const loadMore = useCallback(() => {
    if (hasMore) setVisibleCount((v) => v + PAGE_SIZE);
  }, [hasMore]);

  useEffect(() => {
    if (!loaderRef.current || !hasMore) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && loadMore(),
      { rootMargin: "120px" }
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore, hasMore]);

  useEffect(() => setVisibleCount(PAGE_SIZE), [dept, state, search, qualification]);

  /* ---------------- RENDER ---------------- */
  return (
    <section className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Latest Government Jobs</h1>
        <div className="flex gap-2">
          <span className="rounded-full bg-indigo-50 px-4 py-1.5 text-sm text-indigo-700">
            {filteredJobs.length} jobs available
          </span>
          {clientClosingCount > 0 && (
            <span className="rounded-full bg-red-50 px-4 py-1.5 text-sm text-red-700 font-medium">
              ⏰ {clientClosingCount} jobs closing this week
            </span>
          )}
        </div>
      </div>

      {/* Search & State Filter */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search post, department, state"
            className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        <select
          value={state}
          onChange={(e) => setState(e.target.value as StateFilter)}
          className="rounded-xl border px-4 py-2.5 text-sm"
        >
          {STATES.map((s) => (
            <option key={s} value={s}>
              {s === "All" ? "All States" : s}
            </option>
          ))}
        </select>
      </div>

      {/* Dept Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {(["All", "SSC", "Railway", "Police"] as Dept[]).map((d) => (
          <button
            key={d}
            onClick={() => setDept(d)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition
              ${dept === d ? "bg-indigo-600 text-white" : "bg-gray-100 hover:bg-indigo-100"}`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Job Cards */}
      <motion.ul layout className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <AnimatePresence>
          {visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onClick={() => addRecentJob({ id: job.id, title: job.title, dept: job.dept })}
            />
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* Infinite Loader */}
      {hasMore && (
        <div ref={loaderRef} className="py-6 text-center text-sm text-gray-500">
          Loading more jobs…
        </div>
      )}
      {!hasMore && (
        <div className="text-center text-sm text-gray-400">🎉 No more jobs</div>
      )}
    </section>
  );
}