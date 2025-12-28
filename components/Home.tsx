"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProgramsSection from "./ProgramsSection";
import ResearchSection from "./ResearchSection";
import InternationalCollaborations from "./InternationalCollaborations";
import NewsEventsPage from "./New";
import AlumniStoriesPage from "./Alumni";

export default function HeroSection() {
  return (
    <>
      <section className="relative min-h-[520px] md:h-[520px] w-full overflow-hidden">

        {/* Background Image */}
        <Image
          src="/home.jpg"
          alt="Manipal Jamshedpur Campus"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#1f6f6a]/80" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-0 h-full flex flex-col md:flex-row items-center md:items-center justify-between gap-12">

          {/* LEFT */}
          <div className="text-white max-w-xl w-full">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Jamshedpur
            </h1>

            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🧬</span>
                <p className="text-base md:text-lg">
                  Allied Health Sciences
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-3xl">🩺</span>
                <p className="text-base md:text-lg">Medicine</p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex gap-4 justify-start md:justify-start">
              <button className="border border-white p-3 hover:bg-white hover:text-black transition">
                <ArrowLeft />
              </button>
              <button className="border border-white p-3 hover:bg-white hover:text-black transition">
                <ArrowRight />
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="max-w-xl text-white w-full">
            <p className="text-base md:text-xl leading-relaxed mb-8">
              The MTMC Jamshedpur campus of MAHE is a center of excellence that
              integrates quality education with industry-driven learning in one
              of India’s key industrial hubs. With a focus on research,
              innovation, and professional development.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition">
                APPLY NOW
              </button>
              <button className="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition">
                VISIT WEBSITE
              </button>
            </div>
          </div>

        </div>
      </section>

      <ProgramsSection />
      <ResearchSection />
      <InternationalCollaborations />
      <NewsEventsPage />
      <AlumniStoriesPage />
    </>
  );
}
