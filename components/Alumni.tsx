"use client";

import Image from "next/image";

const alumniData = [
  {
    name: "Satya Nadella",
    role: "CEO Microsoft",
    image: "/ceo.jpg",
  },
  {
    name: "Vikas Khanna",
    role: "Renowned Chef",
    image: "/chef.jpg",
  },
  {
    name: "Rajeev Suri",
    role: "Chair of the Board of Directors, MD & CEO",
    image: "/rajiv_suri1.jpg",
  },
  {
    name: "Ishita Malviya",
    role: "Nat Geo Mission Explorer",
    image: "/ishita.jpg",
  },
];

export default function AlumniStoriesPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          Alumni Stories
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          Our alumni are making their mark in the world as decision-makers,
          innovators, change agents, thought-leaders, and creators, each in
          their own original way. Please visit our Alumni page to know more.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Left Large */}
        <div className="relative h-[260px] sm:h-[320px] lg:h-[420px] rounded overflow-hidden">
          <Image
            src={alumniData[0].image}
            alt={alumniData[0].name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <Overlay name={alumniData[0].name} role={alumniData[0].role} />
        </div>

        {/* Right Column */}
        <div className="grid grid-cols-1 sm:grid-rows-2 gap-6">

          {/* Top Right */}
          <div className="relative h-[220px] sm:h-[200px] rounded overflow-hidden">
            <Image
              src={alumniData[1].image}
              alt={alumniData[1].name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <Overlay name={alumniData[1].name} role={alumniData[1].role} />
          </div>

          {/* Bottom Two */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {alumniData.slice(2).map((item, index) => (
              <div
                key={index}
                className="relative h-[220px] sm:h-[200px] rounded overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <Overlay name={item.name} role={item.role} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="text-center mt-10">
        <button className="border border-orange-500 text-orange-500 px-6 py-2 text-sm font-semibold hover:bg-orange-500 hover:text-white transition">
          KNOW MORE
        </button>
      </div>
    </section>
  );
}

/* Overlay Component */
function Overlay({ name, role }: { name: string; role: string }) {
  return (
    <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4">
      <h3 className="text-white font-semibold text-sm md:text-base">
        {name}
      </h3>
      <p className="text-white text-xs md:text-sm">
        {role}
      </p>
    </div>
  );
}
