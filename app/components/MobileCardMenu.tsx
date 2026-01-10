"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiBriefcase,
  HiDocumentText,
  HiAcademicCap,
  HiClipboardList,
  HiChartBar,
} from "react-icons/hi";

const MobileCardMenu = () => {
  const pathname = usePathname();

  const cards = [
    { name: "Latest Job", path: "/latest-job", icon: <HiBriefcase size={20} /> },
    { name: "Admit Card", path: "/admit-card", icon: <HiDocumentText size={20} /> },
    { name: "Result", path: "/result", icon: <HiChartBar size={20} /> },
    { name: "Admission", path: "/admission", icon: <HiAcademicCap size={20} /> },
    { name: "Syllabus", path: "/syllabus", icon: <HiClipboardList size={20} /> },
    { name: "Answer Key", path: "/answer-key", icon: <HiClipboardList size={20} /> },
  ];

  return (
    <div className="md:hidden bg-pink-50 shadow-md py-2 px-2">
      <div className="flex gap-2 overflow-x-scroll no-scrollbar pb-1">
        {cards.map((item) => {
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`min-w-[70px] h-[60px] flex flex-col items-center justify-center rounded-xl shadow-sm
                transition-all duration-200 ease-in-out
                active:scale-95 hover:scale-105
                ${
                  isActive
                    ? "bg-pink-600 text-white shadow-md scale-105"
                    : "bg-white text-gray-800 hover:shadow-md"
                }
              `}
            >
              {/* Icon */}
              <div
                className={`mb-0.5 transition-transform duration-200
                  ${
                    isActive
                      ? "text-white scale-110"
                      : "text-pink-600"
                  }
                `}
              >
                {item.icon}
              </div>

              {/* Text */}
              <span className="text-[10px] font-semibold text-center leading-tight">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileCardMenu;