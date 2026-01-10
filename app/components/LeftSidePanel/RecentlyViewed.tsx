"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getRecentJobs, StoredJob } from "@/components/LeftSidePanel/RecentViewJobs";

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function RecentlyViewed() {
  const [recent, setRecent] = useState<StoredJob[]>([]);

  useEffect(() => {
    const sync = () => setRecent(getRecentJobs());
    sync();
    window.addEventListener("recentJobsUpdated", sync);
    return () => window.removeEventListener("recentJobsUpdated", sync);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
      {/* RIGHT ACCENT BAR */}
      <div className="absolute right-0 top-0 h-full w-1 bg-purple-300" />

      {/* HEADER */}
      <div className="bg-purple-500 px-4 py-3">
        <h2 className="text-sm font-semibold text-white">
          Recently Viewed
        </h2>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        {recent.length === 0 ? (
          <p className="text-xs text-gray-500">
            No jobs viewed yet
          </p>
        ) : (
          <ul className="space-y-1">
            {recent.map((job) => (
              <li
                key={job.id}
                className="rounded-lg p-2 transition hover:bg-indigo-50"
              >
                <Link
                  href={`/jobs/${job.id}`}
                  className="block text-[15px] font-medium text-indigo-700 hover:underline"
                >
                  {job.title}
                </Link>

                <p className="mt-1 text-xs text-gray-500">
                  Updated: {formatDate(job.viewedAt)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}