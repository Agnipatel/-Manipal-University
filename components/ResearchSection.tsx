import Image from "next/image";

export default function ResearchSection() {
  return (
    <section className="relative bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
            Research is in our nature
          </h2>

          <p className="text-gray-600 max-w-xl mb-8 sm:mb-10 text-sm sm:text-base">
            Ever since the foundation in 1953, we have applied our research
            efforts to develop scientific knowledge with an emphasis on
            interdisciplinary research and engagement with wider research
            community.
          </p>

          {/* Button */}
          <button className="relative px-5 sm:px-6 py-2.5 sm:py-3 font-semibold text-black border border-orange-500 text-sm sm:text-base">
            Research Collaborations →
            <span className="absolute -top-1 -left-1 w-5 sm:w-6 h-5 sm:h-6 border-t-4 border-l-4 border-orange-500"></span>
          </button>
        </div>

        {/* RIGHT IMAGE GRID */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <Image
            src="/r.jpg"
            alt="Lab Work"
            width={300}
            height={200}
            className="rounded-lg object-cover w-full h-[140px] sm:h-[180px]"
          />

          <Image
            src="/r1.png"
            alt="Robotics Lab"
            width={300}
            height={200}
            className="rounded-lg object-cover w-full h-[140px] sm:h-[180px]"
          />

          <div className="col-span-2">
            <Image
              src="/r3.jpg"
              alt="Medical Research"
              width={600}
              height={350}
              className="rounded-lg object-cover w-full h-[200px] sm:h-[260px]"
            />
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="relative mt-12 sm:mt-16 lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 w-full max-w-5xl px-4 sm:px-0">
        <div className="bg-gray-700 text-white rounded-lg shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 text-center divide-y md:divide-y-0 md:divide-x divide-gray-500">

            <div className="p-5 sm:p-6">
              <p className="text-3xl sm:text-4xl font-bold text-yellow-400">37</p>
              <p className="text-xs sm:text-sm">
                Crores of Research Grant for the FY 2018–19
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-3xl sm:text-4xl font-bold text-yellow-400">250+</p>
              <p className="text-xs sm:text-sm">
                International collaborations
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-3xl sm:text-4xl font-bold text-yellow-400">70</p>
              <p className="text-xs sm:text-sm">
                IPRs filed in the last two years
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
