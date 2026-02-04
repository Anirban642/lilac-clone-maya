"use client";
import { useState } from "react";
import Image from "next/image";
import img from "../../public/faq.webp";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Updated Content based on Dr. Maya's Profile
  const faqs = [
    {
      question: "Do you accept insurance?",
      answer: "I am an out-of-network provider. I can provide a monthly superbill for you to submit to your insurance company for potential reimbursement."
    },
    {
      question: "What are your session rates?",
      answer: "Individual sessions are $250. I offer a limited number of sliding scale slots for clients demonstrating financial need."
    },
    {
      question: "Do you offer in-person sessions?",
      answer: "Yes, I offer hybrid options: in-person sessions at my San Francisco office and secure telehealth for residents of California."
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="flex flex-col md:flex-row items-start w-full px-8 md:pl-24 md:pr-12 py-20 md:py-0 md:h-[707px] lg:h-[1050px] lg:py-32 bg-bone">
      
      {/* Left Column: Image - Responsiveness preserved exactly */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-center md:pt-24 lg:pt-0">
        <div className="relative w-[132px] h-[199px] md:w-[245px] md:h-[369px] lg:w-full lg:max-w-[540px] lg:h-auto lg:aspect-[2/3] md:-ml-20 rounded-t-full overflow-hidden border border-obsidian/5">
          <Image
            src={img}
            alt="Clinical FAQ - Dr. Maya Reynolds"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Right Column: FAQs Content - Updated for Obsidian/Clay theme */}
      <div className="w-full md:w-1/2 mt-10 md:mt-20 lg:mt-32 md:pl-0">
        
        <h2 className="text-5xl md:text-4xl lg:text-6xl font-heading font-semibold text-obsidian mb-8 md:mb-12 lg:mb-16">
          FAQs
        </h2>

        <div className="w-full border-t border-obsidian/20">
          {faqs.map((item, index) => (
            <div key={index} className="border-b border-obsidian/20">
              
              <button 
                onClick={() => handleToggle(index)}
                className="w-full py-5 flex items-center text-left hover:opacity-70 transition-opacity"
              >
                {/* Plus / Minus Sign - Changed color to Clay */}
                <span className="text-5xl md:text-4xl lg:text-7xl font-light text-clay mr-8 w-8 leading-none shrink-0 flex justify-center">
                  {openIndex === index ? "-" : "+"}
                </span>
                
                <h3 className="text-3xl md:text-3xl lg:text-5xl font-heading font-medium text-obsidian tracking-tight leading-tight max-w-[200px] md:max-w-none">
                  {item.question}
                </h3>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-40 opacity-100 mb-8" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-lg font-body font-medium text-obsidian opacity-80">
                  {item.answer}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}