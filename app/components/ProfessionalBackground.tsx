"use client";
import { useState } from "react";
import Link from "next/link";

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Content derived from Dr. Maya Reynolds' Profile
  const items = [
    { 
      title: "Education", 
      content: "PhD in Clinical Psychology from the University of California, Berkeley. My doctoral research focused on the intersection of cognitive behavioral science and professional stress." 
    },
    { 
      title: "Licensure", 
      content: "Licensed Clinical Psychologist in the State of California (PSY 123456). My practice adheres to the highest ethical and clinical standards." 
    },
    { 
      title: "Certifications", 
      content: "Certified Gottman Method Couples Therapist and specialized training in Eye Movement Desensitization and Reprocessing (EMDR) for trauma recovery." 
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full flex flex-col">
      
      {/* --- TOP SECTION: Credentials - Changed bg to Mist --- */}
      <div className="w-full bg-mist py-40 md:py-0 md:h-[778px] lg:h-auto lg:py-40 px-6 flex flex-col justify-center">
        
        <h2 className="text-4xl md:text-4xl lg:text-5xl font-heading font-semibold text-obsidian text-center mb-16 tracking-tight">
          Clinical Expertise & <br className="hidden md:block lg:hidden" /> Credentials
        </h2>

        <div className="w-full max-w-3xl md:max-w-md lg:max-w-3xl mx-auto border-t border-obsidian/20">
          {items.map((item, index) => (
            <div key={index} className="border-b border-obsidian/20">
              
              <button 
                onClick={() => handleToggle(index)}
                className="w-full py-3 flex flex-row justify-between md:justify-center lg:justify-between items-center text-left md:text-center lg:text-left hover:opacity-70 transition-opacity relative"
              >
                <span className="text-2xl md:text-xl lg:text-3xl font-heading font-medium text-obsidian">
                  {item.title}
                </span>
                
                {/* Changed Icon Color to Clay */}
                <span className="text-3xl font-light text-clay md:absolute md:right-0 lg:relative">
                  {openIndex === index ? "-" : "+"}
                </span>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-48 opacity-100 mb-6" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-lg md:text-base lg:text-lg font-body text-obsidian opacity-90 leading-relaxed pl-12 md:pl-0 lg:pl-60 md:text-center lg:text-left">
                  {item.content}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* --- BOTTOM SECTION: CTA - Changed bg to Obsidian --- */}
      <div className="w-full bg-obsidian py-40 md:py-0 md:h-[778px] lg:py-[10.5rem] px-6 text-center flex flex-col items-center justify-center">
        
        <h2 className="text-4xl md:text-4xl lg:text-6xl font-heading font-semibold text-bone mb-8 tracking-tight">
          Begin your evolution.
        </h2>
        
        <p className="text-lg md:text-base lg:text-xl font-body text-bone w-full max-w-3xl md:max-w-[320px] lg:max-w-3xl leading-relaxed mb-12 md:mb-12 lg:mb-32 opacity-80">
          Ready to invest in your mental resilience and thrive in every facet of your life? Schedule your consultation today to see if our work is a fit for your needs.
        </p>

        {/* Button - Updated to Bone/Clay theme */}
        <Link 
          href="#"
          className="inline-block border border-clay text-clay px-10 py-4 text-xs font-body font-bold tracking-[0.2em] hover:bg-clay hover:text-bone transition-all duration-500 ease-in-out uppercase"
        >
          Book Your Session &rarr;
        </Link>
      </div>

    </section>
  );
}