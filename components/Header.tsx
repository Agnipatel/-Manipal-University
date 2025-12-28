"use client";

import Image from "next/image";
import { ChevronDown, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-[#f4f4f4] border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center justify-center lg:justify-start w-full lg:w-auto">
          <Image
            src="/logo.svg"
            alt="Manipal University"
            width={180}
            height={80}
            className="h-auto w-auto max-w-[180px]"
            priority
          />
        </div>

        {/* Right Section */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">

          {/* Campus Button */}
          <button className="flex items-center gap-2 text-sm sm:text-base font-semibold">
            Campus
            <ChevronDown className="text-orange-600" size={18} />
          </button>

          {/* Search */}
          <div className="relative w-full sm:w-[300px] lg:w-[420px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search Here"
              className="w-full pl-10 pr-4 py-2.5 border border-orange-500 rounded-full outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

        </div>
      </div>
    </header>
  );
}
