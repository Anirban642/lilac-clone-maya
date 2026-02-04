import Image from "next/image";
import Link from "next/link";
import officeImage2 from "../../public/wwm.jpg";

export default function WorkWithMe() {
  return (
    <section className="flex flex-col md:flex-row w-full h-auto md:h-[808px] lg:min-h-screen">
      
      {/* Left Side: Image */}
      <div className="w-full md:w-1/2 relative h-[269px] md:h-[808px] lg:h-auto lg:min-h-screen">
        <Image
          src={officeImage2}
          alt="Dr. Maya Reynolds - Professional Consultation Space"
          fill
          className="object-cover"
        />
      </div>

      {/* Right Side: Content - NEW DARK THEME (Obsidian) */}
      <div className="w-full md:w-1/2 flex flex-col justify-between bg-obsidian">
        
        <div className="hidden md:block"></div>

        {/* Middle: Text Content */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-10 pb-10 md:py-10 md:pb-20 lg:py-20 lg:pb-40">
          <div className="space-y-8 md:space-y-6 lg:space-y-8 max-w-2xl">
            
            {/* Heading - Now in Bone color */}
            <h2 className="text-4xl md:text-4xl lg:text-6xl text-bone font-heading font-semibold tracking-tight leading-tight">
              Reclaim your path to <span className="italic">balance</span>.
            </h2>
            
            {/* Body Text - Now in Bone color */}
            <div className="space-y-6 md:space-y-4 lg:space-y-6 text-lg md:text-lg lg:text-xl text-bone font-body leading-relaxed opacity-90">
              <p>
                If you are experiencing the following, professional support can help:
              </p>

              {/* Clay color markers for contrast */}
              <ul className="space-y-3 md:space-y-1 lg:space-y-3 list-disc pl-6 marker:text-clay">
                <li>Chronic burnout and professional fatigue</li>
                <li>Anxiety related to high-stakes decision making</li>
                <li>Difficulty disconnecting from work demands</li>
                <li>Strained relationships due to career pressures</li>
                <li>Loss of purpose despite professional success</li>
              </ul>

              <p className="pt-4 md:pt-2 lg:pt-4">
                I provide a confidential, objective space to process these challenges and 
                develop sustainable strategies for high-performance living.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom: Button - Updated for Dark Theme */}
        <Link 
          href="#" 
          className="w-full border-t border-bone/10 px-8 py-6 md:py-8 lg:py-10 hover:bg-clay hover:text-bone transition-all duration-500 ease-in-out flex items-center justify-center group"
        >
          <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-bone">
            Schedule a Discovery Call &rarr;
          </span>
        </Link>
      </div>

    </section>
  );
}