"use client"; 
import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Latest Job", path: "/latest-job" },
    { name: "Admit Card", path: "/admit-card" },
    { name: "Result", path: "/result" },
    { name: "Admission", path: "/admission" },
    { name: "Syllabus", path: "/syllabus" },
    { name: "Answer Key", path: "/answer-key" },
    { name: "Login", path: "/login" },
  ];

  return (
    <nav className="bg-white text-black shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            SarkariJobs
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-3 py-2 rounded-md text-sm transition
                    ${
                      isActive
                        ? "text-indigo-700 bg-indigo-50"
                        : "text-gray-700 hover:bg-gray-100"
                    }
                  `}
                >
                  <span className="relative">
                    {item.name}
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 right-0 mx-auto h-0.5 w-full bg-indigo-600 rounded"></span>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="focus:outline-none">
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="block px-3 py-2 rounded hover:bg-gray-100 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;