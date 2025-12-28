"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react";

const Menu = ({
  title,
  items,
  mobile = false,
}: {
  title: string;
  items: string[];
  mobile?: boolean;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={!mobile ? () => setOpen(true) : undefined}
      onMouseLeave={!mobile ? () => setOpen(false) : undefined}
    >
      <button
        onClick={mobile ? () => setOpen(!open) : undefined}
        className="flex items-center justify-between gap-1 text-sm font-medium text-white hover:text-orange-400 w-full"
      >
        {title}
        <ChevronDown size={14} />
      </button>

      {open && (
        <div
          className={`${
            mobile
              ? "mt-2 space-y-1"
              : "absolute top-full mt-2 w-48 bg-white text-black shadow-lg rounded-md z-50"
          }`}
        >
          {items.map((item) => (
            <Link
              key={item}
              href="#"
              className={`block px-4 py-2 text-sm ${
                mobile
                  ? "text-gray-300 hover:text-orange-400"
                  : "hover:bg-gray-100"
              }`}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-[#1f2328] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-14">

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 ml-auto">
            <Menu
              title="Social Media Hub"
              items={["Instagram", "LinkedIn", "YouTube", "Twitter"]}
            />

            <Menu
              title="Login hub"
              items={["Student Login", "Faculty Login", "Admin Login"]}
            />

            <Menu
              title="Information for"
              items={["Students", "Parents", "Alumni", "Faculty"]}
            />

            <Menu
              title="Careers"
              items={["Teaching", "Non-Teaching", "Internships"]}
            />

            <Link
              href="/apply"
              className="ml-4 bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded font-semibold text-sm"
            >
              APPLY
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
          >
            {mobileOpen ? <X /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden py-6 space-y-4 border-t border-white/10">
            <Menu
              mobile
              title="Social Media Hub"
              items={["Instagram", "LinkedIn", "YouTube", "Twitter"]}
            />

            <Menu
              mobile
              title="Login hub"
              items={["Student Login", "Faculty Login", "Admin Login"]}
            />

            <Menu
              mobile
              title="Information for"
              items={["Students", "Parents", "Alumni", "Faculty"]}
            />

            <Menu
              mobile
              title="Careers"
              items={["Teaching", "Non-Teaching", "Internships"]}
            />

            <Link
              href="/apply"
              className="block bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded font-semibold text-sm text-center"
            >
              APPLY
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
