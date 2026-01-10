import { LinkItem } from "@/components/PanelCommonCode/type";
import DeptBadge from "@/components/PanelCommonCode/DeptBadge";

export default function LinkRow({ item }: { item: LinkItem }) {
  return (
    <li className="rounded-lg px-2 py-2 hover:bg-gray-50 transition">
      <a href={item.href} className="text-sm font-medium text-black-700">
        {item.label}
      </a>

      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-gray-500">
        <span>Updated: {item.updated}</span>
        <DeptBadge dept={item.dept} />
      </div>
    </li>
  );
}