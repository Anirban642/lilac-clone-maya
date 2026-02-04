import Image from "next/image";
import img1 from "../../public/specs1.webp";
import img2 from "../../public/specs2.webp";
import img3 from "../../public/specs3.webp";

export default function Specialties() {
  return (
    <section className="w-full bg-bone px-4 md:px-6 lg:px-10 py-20 md:py-16 lg:py-32">
      
      {/* Section Heading - Updated for SEO */}
      <h2 className="text-4xl md:text-5xl lg:text-6xl text-obsidian font-heading font-semibold text-center mb-16 md:mb-10 lg:mb-18 tracking-tight">
        Clinical Specialties
      </h2>

      {/* Grid Container - Kept all your responsiveness logic */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 lg:gap-5 w-full justify-items-center">
        
        {/* --- Card 1: Executive Anxiety --- */}
        <div className="bg-mist border border-obsidian/10 p-7 md:p-6 lg:p-8 flex flex-col justify-between h-full min-h-[472px] md:min-h-[394px] lg:min-h-[472px] md:max-w-[239px] lg:max-w-none overflow-hidden">
          
          <div className="space-y-6 md:space-y-4 lg:space-y-6">
            <h3 className="text-2xl md:text-xl lg:text-2xl font-heading font-semibold text-obsidian">
              Executive Anxiety
            </h3>
            
            <p className="text-base md:text-sm lg:text-base font-body font-medium text-obsidian leading-relaxed opacity-90">
              High-performance stress management for leaders navigating the unique pressures of the San Francisco tech and finance sectors.
            </p>
          </div>
          
          <div className="relative w-full max-w-[266px] md:max-w-[150px] lg:max-w-[400px] aspect-square lg:mt-2 mx-auto rounded-full overflow-hidden translate-y-6 md:translate-y-4 lg:translate-y-2">
            <Image
              src={img1} 
              alt="Anxiety and Stress Management"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* --- Card 2: Relationship Therapy --- */}
        <div className="bg-mist border border-obsidian/10 p-7 md:p-6 lg:p-8 flex flex-col justify-between h-full min-h-[472px] md:min-h-[394px] lg:min-h-[472px] md:max-w-[239px] lg:max-w-none overflow-hidden">
          <div className="space-y-6 md:space-y-4 lg:space-y-6">
            <h3 className="text-2xl md:text-xl lg:text-2xl font-heading font-semibold text-obsidian">
              Relationships
            </h3>
            <p className="text-base md:text-sm lg:text-base font-body font-medium text-obsidian leading-relaxed opacity-90">
              Cultivating emotional intelligence and deeper connection for high-achieving couples and professionals.
            </p>
          </div>
          
          <div className="relative w-full max-w-[266px] md:max-w-[150px] lg:max-w-[400px] aspect-square mt-2 mx-auto rounded-full overflow-hidden translate-y-6 md:translate-y-4 lg:translate-y-2">
            <Image
              src={img2}
              alt="Modern Relationship Coaching"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* --- Card 3: Career Strategy --- */}
        <div className="bg-mist border border-obsidian/10 p-7 md:p-6 lg:p-8 flex flex-col justify-between h-full min-h-[472px] md:min-h-[394px] lg:min-h-[472px] md:max-w-[239px] lg:max-w-none overflow-hidden">
          <div className="space-y-6 md:space-y-4 lg:space-y-6">
            <h3 className="text-2xl md:text-xl lg:text-2xl font-heading font-semibold text-obsidian">
              Career Strategy
            </h3>
            <p className="text-base md:text-sm lg:text-base font-body font-medium text-obsidian leading-relaxed opacity-90">
              Navigating pivotal career transitions and overcoming imposter syndrome during major industry shifts or job changes.
            </p>
          </div>
          
          <div className="relative w-full max-w-[266px] md:max-w-[150px] lg:max-w-[400px] aspect-square mt-2 mx-auto rounded-full overflow-hidden translate-y-6 md:translate-y-4 lg:translate-y-2">
            <Image
              src={img3}
              alt="Career Strategy and Imposter Syndrome"
              fill
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}