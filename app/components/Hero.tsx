import Image from "next/image";
import Link from "next/link";
// INSTRUCTION: Use Dr. Maya's portrait image here
import mayaHero from "../../public/hero.png"; 

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center w-full pl-5 md:pl-10 pr-5 md:pr-10 pb-24 pt-18 md:py-60 lg:pt-0 lg:pb-0 min-h-dvh md:min-h-[1090px] bg-bone">
      
      {/* Image Section - Kept all your responsiveness exactly as is */}
      <div className="relative w-[179px] h-[269px] md:w-[310px] md:h-[465px] lg:w-[35vw] lg:h-[110vh] rounded-t-full overflow-hidden shrink-0 mt-12 mx-auto md:mx-0 lg:ml-12 md:ml-2">
        <Image
          src={mayaHero}
          alt="Dr. Maya Reynolds - Psychologist in San Francisco"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Text Section - Kept all your responsiveness exactly as is */}
      <div className="flex-1 flex flex-col items-center text-center space-y-10 md:items-center md:text-center md:pl-10 lg:-mt-44 lg:pl-10">
        
        {/* SEO Optimized Heading */}
        <h1 className="text-6xl md:text-5xl lg:text-[6rem] font-heading font-semibold leading-[1.05] tracking-tight text-obsidian px-4">
          Resilience for the <br />
          Modern Professional
        </h1>

        {/* SEO Optimized Subtext */}
        <p className="text-lg md:text-xl font-body font-medium text-obsidian max-w-lg opacity-90">
          Evidence-based therapy for high-achieving individuals and couples in San Francisco.
        </p>

        {/* Updated Button to Clay/Obsidian theme */}
        <Link 
          href="#"
          className="inline-block border border-clay text-clay px-10 py-4 text-xs font-body font-bold tracking-[0.2em] hover:bg-clay hover:text-bone transition-all duration-700 ease-in-out uppercase"
        >
          Book a Consultation &rarr;
        </Link>
      </div>

    </section>
  );
}