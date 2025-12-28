"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  "About Us",
  "Admissions",
  "Institutes",
  "Research",
  "News & Events",
];

export default function MainNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Top Bar */}
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Desktop Menu */}
          <ul className="hidden lg:flex w-full justify-between items-center text-lg xl:text-xl font-semibold text-gray-800">
            {navItems.map((item) => (
              <li key={item}>
                <Link
                  href="#"
                  className="hover:text-orange-600 transition"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden ml-auto"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div className="lg:hidden pb-4">
            <ul className="flex flex-col gap-4 text-base font-semibold text-gray-800">
              {navItems.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="block py-2 hover:text-orange-600 transition"
                    onClick={() => setOpen(false)}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </nav>
  );
}
