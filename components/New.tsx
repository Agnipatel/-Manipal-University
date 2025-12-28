"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const newsData = [
  {
    date: "26 Nov 2025",
    title:
      "Special Postal Cover Launched at MAHE’s 33rd Convocation to Honour Chancellor Dr. Ramdas M. Pai",
    image: "/n.png",
  },
  {
    date: "20 Nov 2025",
    title:
      "MAHE Recognized for Excellence in Higher Education and Research",
    image: "/n1.png",
  },
  {
    date: "15 Nov 2025",
    title:
      "International Conference on Emerging Technologies Held at MAHE",
    image: "/n3.png",
  },
];

const eventsData = [
  { date: "18 Dec 2025", title: "Alumni Reunion 2025 MSAP" },
  { date: "15 Dec 2025", title: "Frontiers in Gamete Biology and Stem Cell Research" },
  { date: "09 Dec 2025", title: "Dr Sudarshan Ballal Oration 2025" },
];

export default function NewsEventsPage() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % newsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentNews = newsData[active];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* NEWS */}
        <div className="lg:col-span-2">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">News</h2>

          <div className="relative rounded-lg overflow-hidden shadow">
            <Image
              src={currentNews.image}
              alt="News"
              width={900}
              height={450}
              className="w-full h-[240px] sm:h-[320px] lg:h-[380px] object-cover transition-all duration-700"
            />

            {/* Date Badge */}
            <div className="absolute top-3 left-3 bg-yellow-400 text-black text-xs sm:text-sm font-bold px-3 py-2 text-center">
              {currentNews.date.split(" ")[0]}{" "}
              {currentNews.date.split(" ")[1]}<br />
              {currentNews.date.split(" ")[2]}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 flex items-end">
              <p className="text-white p-4 sm:p-6 text-sm sm:text-lg font-medium">
                {currentNews.title}
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex gap-2 justify-end mt-3">
            {newsData.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full border ${
                  i === active ? "bg-orange-500" : "bg-white"
                }`}
              />
            ))}
          </div>

          <button className="mt-6 text-orange-600 font-semibold hover:underline text-sm sm:text-base">
            VIEW MORE NEWS →
          </button>
        </div>

        {/* EVENTS */}
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">Events</h2>

          <div className="space-y-5">
            {eventsData.map((event, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="bg-yellow-400 text-black font-bold px-3 py-2 text-center text-xs sm:text-sm min-w-[60px]">
                  {event.date.split(" ")[0]}<br />
                  {event.date.split(" ")[1]}<br />
                  {event.date.split(" ")[2]}
                </div>
                <p className="text-orange-600 font-medium hover:underline cursor-pointer text-sm sm:text-base">
                  {event.title}
                </p>
              </div>
            ))}
          </div>

          <button className="mt-6 text-orange-600 font-semibold hover:underline text-sm sm:text-base">
            VIEW MORE EVENTS →
          </button>
        </div>

      </div>
    </section>
  );
}
