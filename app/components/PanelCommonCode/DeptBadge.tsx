import { LinkItem } from "@/components/PanelCommonCode/type";

export default function DeptBadge({ dept }: { dept?: LinkItem["dept"] }) {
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