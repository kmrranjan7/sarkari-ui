"use client";

import { useEffect, useRef, useState, UIEvent } from "react";

/* ================= TYPES ================= */

export type AdmitNotification = {
  id: number;
  title: string;
  department?: "SSC" | "Railway" | "Police" | "State" | "Other";
  updatedDate?: string;
};

type ApiResponse = {
  content: AdmitNotification[];
  totalElements: number;
};

const PAGE_SIZE = 10;

/* ================= COLOR VARIANTS (FROM OLD CODE) ================= */

const VARIANT_UI = {
  admit: {
    border: "border-violet-300",
    bg: "bg-violet-500",
    title: "text-white",
    hint: "text-blue-400",
  },
};

/* ================= HELPERS (FROM OLD CODE) ================= */

function DeptBadge({ dept }: { dept?: AdmitNotification["department"] }) {
  if (!dept) return null;

  const map = {
    SSC: "bg-indigo-100 text-indigo-700",
    Railway: "bg-emerald-100 text-emerald-700",
    Police: "bg-orange-100 text-orange-700",
    State: "bg-sky-100 text-sky-700",
    Other: "bg-gray-100 text-gray-700",
  };

  return (
    <span className={`px-2 py-0.5 rounded-md text-[11px] ${map[dept]}`}>
      {dept}
    </span>
  );
}

/* ================= COMPONENT ================= */

export default function AdmitCardPanel() {
  const ui = VARIANT_UI.admit;

  const [items, setItems] = useState<AdmitNotification[]>([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const loading = useRef(false);

  /* ===== Fetch Data ===== */
  useEffect(() => {
    fetchData(page);
  }, [page]);

  async function fetchData(p: number) {
    if (loading.current) return;
    loading.current = true;

    const res = await fetch(
      `http://localhost:8080/api/notifications?type=ADMIT&page=${p}&size=${PAGE_SIZE}`,
      { cache: "no-store" }
    );

    const data: ApiResponse = await res.json();

    setItems(prev => {
      const map = new Map(prev.map(i => [i.id, i]));
      data.content.forEach(i => map.set(i.id, i));
      return Array.from(map.values());
    });

    setTotal(data.totalElements);
    loading.current = false;
  }

  /* ===== Scroll Handler (FROM OLD CODE) ===== */
  const onScroll = (e: UIEvent<HTMLUListElement>) => {
    const el = e.currentTarget;
    if (
      el.scrollTop + el.clientHeight >= el.scrollHeight - 20 &&
      items.length < total
    ) {
      setPage(p => p + 1);
    }
  };

  return (
    <section
      className={`relative border-l-4 overflow-hidden rounded-2xl ${ui.border} bg-white shadow-sm`}
    >
      {/* ===== Sticky Header (OLD UI) ===== */}
      <div className={`sticky top-0 z-10 px-4 py-3 ${ui.bg}`}>
        <div className="flex items-center justify-between">
          <h3 className={`text-sm font-semibold ${ui.title}`}>
            Latest Admit Cards
          </h3>

          {/* View All (OLD animation preserved) */}
          <a
            href="/admit"
            className="
              group inline-flex items-center gap-1
              text-xs font-medium text-white/90
              transition-all duration-200
              hover:text-white
            "
          >
            <span className="relative">
              View All →
              <span
                className="
                  absolute left-0 -bottom-0.5 h-[1px] w-full
                  origin-left scale-x-0 bg-white
                  transition-transform duration-200
                  group-hover:scale-x-100
                "
              />
            </span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>

      {/* ===== Scroll Area (OLD UI) ===== */}
      <ul
        onScroll={onScroll}
        className="mt-2 max-h-[380px] space-y-0 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300"
      >
        {items.map(item => (
          <li
            key={item.id}
            className="rounded-lg px-2 py-2 hover:bg-gray-50 transition"
          >
            <p className="text-sm font-medium text-black-700">
              {item.title}
            </p>

            <div className="mt-0.5 flex items-center gap-2 text-[11px] text-gray-500">
              <span>Updated: {item.updatedDate}</span>
              <DeptBadge dept={item.department} />
            </div>
          </li>
        ))}
      </ul>

      {/* ===== Scroll Hint (OLD UI) ===== */}
      <p className={`mt-2 text-center text-[11px] ${ui.hint}`}>
        Scroll to load more ↓
      </p>
    </section>
  );
}