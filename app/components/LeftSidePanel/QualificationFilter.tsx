"use client";

import { useState } from "react";

const QUALIFICATIONS = [
  "All",
  "10th",
  "12th",
  "Graduate",
  "Post Graduate",
] as const;

export default function QualificationFilter() {
  const [selected, setSelected] = useState<string>("All");

  const selectQualification = (q: string) => {
    setSelected(q);
    window.dispatchEvent(
      new CustomEvent("qualificationChanged", { detail: q })
    );
  };

  

  return (
    <aside className="space-y-4">

      {/* QUALIFICATION FILTER */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">
        <div className="absolute right-0 top-0 h-full w-1 bg-indigo-300" />

        <div className="bg-indigo-500 px-4 py-3">
          <h2 className="text-sm font-semibold text-white">
            Qualification
          </h2>
        </div>

        <div className="p-3 flex flex-wrap gap-2">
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

    </aside>
  );
}