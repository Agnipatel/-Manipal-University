import { GraduationCap, DollarSign, Briefcase } from "lucide-react";

export default function ProgramsSection() {
  return (
    <section className="bg-[#1f2428] text-white py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="relative text-center mb-10 sm:mb-12">
          <div className="w-10 h-1 bg-yellow-400 mx-auto mb-4"></div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
            370+ programs. 36+ disciplines. One MAHE
          </h2>

          {/* Divider with notch */}
          <div className="relative mt-5 sm:mt-6">
            <div className="h-px bg-gray-500"></div>
            <div className="absolute left-1/2 -translate-x-1/2 -top-2 w-6 h-6 sm:w-8 sm:h-8 bg-[#1f2428] rotate-45 border border-gray-500"></div>
          </div>
        </div>

        {/* Description */}
        <p className="text-center max-w-4xl mx-auto text-sm sm:text-base lg:text-lg text-gray-300 mb-12 sm:mb-16 lg:mb-20">
          <span className="font-semibold text-white">MAHE Manipal</span> is one of
          Indias leading academic and research institutions. It has been granted
          Institution of Eminence status by the Ministry of Education, Government of India.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">

          <Card
            icon={<GraduationCap className="w-10 h-10 sm:w-12 sm:h-12" />}
            title="Faculty of Health Sciences"
            active
          />

          <Card
            icon={<DollarSign className="w-10 h-10 sm:w-12 sm:h-12" />}
            title="Faculty of Technology & Science"
          />

          <Card
            icon={<Briefcase className="w-10 h-10 sm:w-12 sm:h-12" />}
            title="Faculty of Management, Law, Humanities & Social Sciences"
          />

        </div>
      </div>
    </section>
  );
}

/* Card Component */
function Card({
  icon,
  title,
  active,
}: {
  icon: React.ReactNode;
  title: string;
  active?: boolean;
}) {
  return (
    <div
      className={`border p-6 sm:p-8 lg:p-10 text-center transition hover:border-orange-500 ${
        active ? "border-orange-500" : "border-gray-400"
      }`}
    >
      <div className="text-orange-500 mb-4 sm:mb-6 flex justify-center">
        {icon}
      </div>
      <h3 className="text-base sm:text-lg lg:text-xl font-semibold leading-snug">
        {title}
      </h3>
    </div>
  );
}
