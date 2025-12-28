import Image from "next/image";

const partners = [
  { name: "ANU", logo: "/image.png" },
  { name: "Boston", logo: "/image (1).png" },
  { name: "Kings", logo: "/i.jpg" },
  { name: "McGill", logo: "/i2.png" },
  { name: "Manchester", logo: "/image.png" },
];

export default function InternationalCollaborations() {
  return (
    <section className="bg-[#1f2428] py-16 sm:py-20 lg:py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">

        {/* Yellow underline */}
        <div className="w-10 h-[3px] bg-yellow-400 mx-auto mb-4"></div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
          International Collaborations
        </h2>

        {/* Description */}
        <p className="max-w-4xl mx-auto text-gray-300 text-sm sm:text-base leading-relaxed mb-12 sm:mb-16">
          Manipal Academy of Higher Education is a globally engaged institution
          with active partnership with more than 250+ leading universities
          around the globe. Our relations with institutions, government agencies
          and organisations in study, research and service provide faculty and
          students access to world-class institutions, experiences and
          resources.
        </p>

        {/* Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 items-center mb-12 sm:mb-16">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="border border-white/70 p-4 sm:p-6 flex items-center justify-center h-24 sm:h-28 bg-transparent"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={70}
                className="object-contain max-h-full"
              />
            </div>
          ))}
        </div>

        {/* Button */}
        <button className="border border-white px-6 sm:px-8 py-2.5 sm:py-3 text-sm font-semibold tracking-wide hover:bg-white hover:text-black transition">
          SEE ALL PARTNERS
        </button>
      </div>
    </section>
  );
}
