import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#eef1f4] pt-10 sm:pt-12 pb-6 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

    
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">

          <ul className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-10 lg:gap-24 text-base sm:text-lg font-medium">
            <li><Link href="#">Study</Link></li>
            <li><Link href="#">Research</Link></li>
            <li><Link href="#">Discover</Link></li>
            <li><Link href="#">Related Links</Link></li>
          </ul>

     
          <div className="flex flex-col sm:flex-row lg:flex-col items-center lg:items-end gap-4 sm:gap-6">
            <button className="border-2 border-orange-600 text-orange-600 px-6 sm:px-8 py-2.5 sm:py-3 font-semibold hover:bg-orange-600 hover:text-white transition w-full sm:w-auto">
              APPLY FOR ADMISSIONS
            </button>
            <button className="border-2 border-orange-600 text-orange-600 px-6 sm:px-8 py-2.5 sm:py-3 font-semibold hover:bg-orange-600 hover:text-white transition w-full sm:w-auto">
              DOWNLOAD PROSPECTUS
            </button>
          </div>
        </div>

       
        <div className="flex flex-col lg:flex-row justify-between items-center border-t pt-6 gap-6">

        
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">

         
            <div className="flex items-center gap-2">
              <Image
                src="/manipal-logo.png"
                alt="Manipal"
                width={45}
                height={45}
              />
              <span className="font-semibold text-sm sm:text-base">
                Social Media Hub
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 sm:gap-4">
              <SocialIcon icon={<Facebook size={18} />} />
              <SocialIcon icon={<Twitter size={18} />} />
              <SocialIcon icon={<Youtube size={18} />} />
              <SocialIcon icon={<Instagram size={18} />} />
              <SocialIcon icon={<Linkedin size={18} />} />
            </div>
          </div>

          {/* Right Logos */}
          <div className="flex flex-wrap justify-center gap-4">
            <Image src="/naac.png" alt="NAAC" width={36} height={36} />
            <Image src="/nirf.png" alt="NIRF" width={36} height={36} />
            <Image src="/the.png" alt="THE" width={36} height={36} />
            <Image src="/qs.png" alt="QS" width={36} height={36} />
          </div>
        </div>

        <p className="text-center text-xs sm:text-sm mt-6 text-gray-700">
          ©2025 Manipal Academy of Higher Education
        </p>
      </div>
    </footer>
  );
}

/* Social Icon */
function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="border border-gray-400 p-2 hover:bg-gray-200 transition cursor-pointer rounded">
      {icon}
    </div>
  );
}
