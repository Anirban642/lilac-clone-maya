import Image from "next/image";
import Link from "next/link";
import officeImage from "../../public/holy.jpg"; 

export default function ContentSplit() {
  return (
    <section className="flex flex-col-reverse md:flex-row w-full h-auto md:h-[532px] lg:h-[87vh]">
      
      {/* Left Side: Container - Changed bg to Mist Grey */}
      <div className="w-full md:w-1/2 flex flex-col justify-between bg-mist">
        
        <div className="hidden md:block"></div>

        {/* Middle: Text Content - Updated to Obsidian and Inter/Lora fonts */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-24 py-14 md:py-10 lg:pb-30">
          <div className="space-y-8 max-w-3xl">
            <h2 className="text-4xl md:text-5xl lg:text-7xl text-obsidian font-heading font-semibold tracking-tight leading-tight">
              A Holistic Path <br /> to Growth.
            </h2>
            
            <div className="space-y-6 text-lg md:text-base lg:text-xl text-obsidian font-body leading-relaxed opacity-90">
              <p>
                My approach integrates evidence-based techniques with a deep understanding of the unique 
                pressures faced by modern professionals. 
              </p>
              <p>
                Together, we will navigate career transitions, strengthen relationships
                 required to thrive in both your personal and professional life.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom: Button - Updated to match Obsidian/Clay theme */}
        <Link 
          href="#" 
          className="w-full border-t border-obsidian/20 px-8 py-6 md:py-4 lg:py-10 hover:bg-obsidian hover:text-bone transition-all duration-500 ease-in-out flex items-center justify-center group"
        >
          <span className="text-xm font-body font-bold tracking-[0.2em] uppercase text-obsidian group-hover:text-bone">
            View My Approach &rarr;
          </span>
        </Link>
      </div>

      {/* Right Side: Image - Responsiveness kept exactly as is */}
      <div className="w-full md:w-1/2 relative h-67.5 md:h-[532px] lg:h-full">
        <Image
          src={officeImage}
          alt="Dr. Maya Reynolds Therapy Office"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}