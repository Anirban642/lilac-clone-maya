import Image from "next/image";
import office1 from "../../public/office1.jpeg"; 
import office2 from "../../public/wwm.jpeg";

export default function Office() {
  return (
    <section className="w-full bg-[#D9D2C9] px-6 md:px-16 lg:px-24 py-20 md:py-32 overflow-hidden border-t border-obsidian/5">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center max-w-screen-2xl mx-auto">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-5 space-y-10 order-2 lg:order-1">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-semibold text-obsidian tracking-tight leading-tight">
              A Sanctuary in <br /> the City.
            </h2>
            <p className="text-lg md:text-xl font-body text-obsidian opacity-90 leading-relaxed max-w-xl">
              Located in the heart of San Francisco’s Presidio Terrace, our practice is designed 
              as a private, high-end retreat from the demands of professional life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-obsidian/10">
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-obsidian uppercase tracking-widest text-xs">Environment</h4>
              <p className="font-body text-base text-obsidian/80">Soft lighting, natural textures, and soundproofed for complete privacy.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-obsidian uppercase tracking-widest text-xs">Format</h4>
              <p className="font-body text-base text-obsidian/80">Available for in-person sessions and secure, end-to-end encrypted telehealth.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Image Gallery */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[500px] lg:max-w-[600px]">
            
            {/* Image 1: The Main Arch Frame (Visible on all devices) */}
            <div className="relative w-[85%] aspect-[3/4] rounded-t-full overflow-hidden border border-obsidian/10 shadow-sm z-0">
              <Image 
                src={office1} 
                alt="Main therapy space" 
                fill 
                className="object-cover"
                priority
              />
            </div>

            {/* --- DESKTOP VERSION OF IMAGE 2 --- */}
            {/* 'hidden md:block' makes it appear only on Tablet and PC */}
            <div className="absolute -bottom-10 -right-4 md:-right-10 w-[45%] aspect-[2/3] rounded-full overflow-hidden border-4 border-[#D9D2C9] shadow-xl z-10 hidden md:block">
              <Image 
                src={office2} 
                alt="Office detail view desktop" 
                fill 
                className="object-cover"
              />
            </div>

            {/* --- MOBILE VERSION OF IMAGE 2 --- */}
            {/* 'md:hidden' makes it appear only on Phones */}
            <div className="relative w-[60%] aspect-[2/3] rounded-full border-4 border-[#D9D2C9] mt-[-160px] ml-auto z-10 md:hidden shadow-lg overflow-hidden">
              <Image 
                  src={office2} 
                  alt="Office detail view mobile" 
                  fill 
                  className="object-cover"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}