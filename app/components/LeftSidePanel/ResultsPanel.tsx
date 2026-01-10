"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getRecentJobs, StoredJob } from "@/components/LeftSidePanel/RecentViewJobs";

const QUALIFICATIONS = [
  "All",
  "10th",
  "12th",
  "Graduate",
  "Post Graduate",
] as const;

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Sidebar() {
  const [recent, setRecent] = useState<StoredJob[]>([]);
  const [selected, setSelected] = useState<string>("All");

  useEffect(() => {
    const sync = () => setRecent(getRecentJobs());
    sync();
    window.addEventListener("recentJobsUpdated", sync);
    return () => window.removeEventListener("recentJobsUpdated", sync);
  }, []);

  const selectQualification = (q: string) => {
    setSelected(q);
    window.dispatchEvent(
      new CustomEvent("qualificationChanged", { detail: q })
    );
  };

  return (
    <aside className="space-y-4">

      {/* QUALIFICATION FILTER */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-indigo shadow-sm">
     {/* LEFT ACCENT BAR */}
     <div className="absolute right-0 top-0 h-full w-1 bg-indigo-300" />
        <div className="bg-indigo-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">
              Qualification
            </h2>
            {/* <span className="text-xs text-red-400">
              {recent.length} links
            </span> */}
          </div>
        </div>

        <div className="p-3 space-y-2">
          {QUALIFICATIONS.map((q) => (
            <button
              key={q}
              onClick={() => selectQualification(q)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                selected === q
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 hover:bg-indigo-100"
              }`}
            >
              {q}
            </button>
          ))}
        </div>

      </section>

      {/* RECENTLY VIEWED */}
      <section className="relative overflow-hidden rounded-2xl border border-purple-100 bg-teal purple-sm">
        
        {/* LEFT ACCENT BAR */}
        <div className="absolute right-0 top-0 h-full w-1 bg-purple-300" />

        {/* HEADER */}
        <div className="bg-purple-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">
              Recently Viewed
            </h2>
            {/* <span className="text-xs text-red-400">
              {recent.length} links
            </span> */}
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-4">
          {recent.length === 0 ? (
            <p className="text-xs text-gray-500">
              No jobs viewed yet
            </p>
          ) : (
            <ul >
              {recent.map((job) => (
                <li
                  key={job.id}
                  className="rounded-lg p-2 transition hover:bg-indigo-50"
                >
                  {/* Title */}
                  <Link
                    href={`/jobs/${job.id}`}
                    className="block text-[15px] font-medium text-indigo-700 hover:underline"
                  >
                    {job.title}
                  </Link>

                  {/* Meta */}
                  <p className="mt-1 text-xs text-gray-500">
                    Updated: {formatDate(job.viewedAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

    </aside>
  );
}