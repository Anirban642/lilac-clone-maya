import Image from "next/image";
import Link from "next/link";
import mayaArch from "../../public/hero.png"; 
import officeCircle from "../../public/calm.jpeg";

export default function About() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center w-full px-8 md:px-10 lg:px-24 py-20 md:py-0 md:h-[762px] lg:h-[1150px] lg:pt-32 lg:pb-54 bg-mist overflow-hidden">
      
      {/* Left Side: Content - Updated for Dr. Maya Reynolds */}
      <div className="w-full md:w-1/2 space-y-8 md:space-y-6 lg:space-y-10 flex flex-col items-start text-left md:pl-5 lg:pl-10 mt-16 md:mt-0">
        
        <h2 className="text-5xl md:text-5xl lg:text-7xl font-heading font-semibold text-obsidian tracking-tight">
          Meet Dr. Maya.
        </h2>
        
        <p className="text-lg md:text-base lg:text-xl font-body text-obsidian leading-relaxed font-medium opacity-90 max-w-3xl">
          As a Clinical Psychologist specializing in evidence-based care, I help high-achievers 
          bridge the gap between professional success and personal fulfillment. My approach is 
          direct, grounded, and tailored to the unique mental health needs of San Francisco’s 
          driven professional community.
        </p>
        
        {/* Button Container - Updated for Obsidian/Clay theme */}
        <div className="w-full flex justify-center lg:justify-start mt-10 lg:mt-36">
          <Link 
            href="#"
            className="inline-block border border-obsidian text-obsidian px-10 py-4 text-xs font-body font-bold tracking-[0.2em] hover:bg-obsidian hover:text-bone transition-all duration-500 ease-in-out uppercase"
          >
            My Full Bio &rarr;
          </Link>
        </div>
      </div>

      {/* Right Side: Images - Kept all your responsiveness logic */}
      <div className="w-full md:w-1/2 flex justify-center lg:justify-center relative md:pt-10">
        <div className="relative">
          {/* Main Portrait Arch */}
          <div className="relative w-[180px] h-[269px] md:w-[340px] md:h-[520px] lg:w-[520px] lg:h-[780px] rounded-t-full overflow-hidden z-0 border border-obsidian/5">
            <Image
              src={mayaArch}
              alt="Dr. Maya Reynolds - Clinical Psychologist"
              fill
              className="object-cover"
            />
          </div>

          {/* Office Detail Circle */}
          <div className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 lg:-bottom-24 lg:-right-44 w-[129px] h-[129px] md:w-[170px] md:h-[170px] lg:w-[375px] lg:h-[375px] rounded-full overflow-hidden z-10 border-4 border-mist">
            <Image
              src={officeCircle}
              alt="Therapy Office Interior Detail"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

    </section>
  );
}