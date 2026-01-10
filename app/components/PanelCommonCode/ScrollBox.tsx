"use client";

import { UIEvent } from "react";
import { LinkItem } from "@/components/PanelCommonCode/type";
import LinkRow from "@/components/PanelCommonCode/LinkRow";

const VARIANT_UI = {
  admit: {
    border: "border-violet-300",
    bg: "bg-violet-500",
    title: "text-white",
    hint: "text-blue-400",
  },
  result: {
    border: "border-slate-300",
    bg: "bg-slate-500",
    title: "text-white",
    hint: "text-blue-400",
  },
};

export default function ScrollBox({
  title,
  items,
  onScroll,
  variant,
  viewAllHref,
  viewAllLabel,
}: {
  title: string;
  items: LinkItem[];
  onScroll: (e: UIEvent<HTMLUListElement>) => void;
  variant: "admit" | "result";
  viewAllHref?: string;
  viewAllLabel?: string;
}) {
  const ui = VARIANT_UI[variant];

  return (
    <section
      className={`relative border-l-4 rounded-2xl ${ui.border} bg-white shadow-sm`}
    >
      {/* Header */}
      <div className={`sticky top-0 z-10 px-4 py-3 ${ui.bg}`}>
        <div className="flex justify-between">
          <h3 className={`text-sm font-semibold ${ui.title}`}>{title}</h3>

          {viewAllHref && (
            <a
              href={viewAllHref}
              className="group text-xs text-white/90 hover:text-white"
            >
              {viewAllLabel ?? "View All →"}
              <span className="inline-block ml-1 group-hover:translate-x-1 transition">
                →
              </span>
            </a>
          )}
        </div>
      </div>

      {/* List */}
      <ul
        onScroll={onScroll}
        className="max-h-[380px] overflow-y-auto pr-1"
      >
        {items.map((item, i) => (
          <LinkRow key={`${item.label}-${i}`} item={item} />
        ))}
      </ul>

      <p className={`text-center text-[11px] ${ui.hint}`}>
        Scroll to load more ↓
      </p>
    </section>
  );
}