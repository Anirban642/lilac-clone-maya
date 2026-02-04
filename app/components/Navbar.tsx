"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Changed bg-cream to bg-bone */}
      <nav className="flex justify-between items-center px-6 py-6 md:px-16 md:py-8 relative z-50 bg-bone">
        
        {/* --- DESKTOP VIEW --- */}
        {/* Changed Font to Lora (font-heading) and color to Obsidian */}
        <div className="hidden lg:block text-3xl font-heading font-semibold tracking-tight text-obsidian">
          Dr. Maya Reynolds
        </div>
        
        {/* Changed Font to Inter (font-body) */}
        <div className="hidden lg:flex gap-10 text-lg font-body font-medium text-obsidian">
          <Link href="#" className="hover:text-clay transition-colors">Services</Link>
          <Link href="#" className="hover:text-clay transition-colors">About</Link>
          <Link href="#" className="hover:text-clay transition-colors">Contact</Link>
        </div>

        {/* --- MOBILE & TABLET VIEW --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-obsidian focus:outline-none"
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
            </svg>
          )}
        </button>

        <div className="lg:hidden text-2xl font-heading font-semibold text-obsidian">
          Dr. Maya Reynolds
        </div>

      </nav>

      {/* --- OVERLAY --- */}
      {/* Changed background to Bone and links to Obsidian/Clay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-bone flex flex-col items-center justify-center space-y-8">
          <Link href="#" onClick={() => setIsOpen(false)} className="text-4xl font-heading text-obsidian hover:text-clay transition-colors">
            Services
          </Link>
          <Link href="#" onClick={() => setIsOpen(false)} className="text-4xl font-heading text-obsidian hover:text-clay transition-colors">
            About
          </Link>
          <Link href="#" onClick={() => setIsOpen(false)} className="text-4xl font-heading text-obsidian hover:text-clay transition-colors">
            Contact
          </Link>
        </div>
      )}
    </>
  );
}