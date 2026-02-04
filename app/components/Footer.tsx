import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full flex flex-col">
      
      {/* --- TOP PART: Info & Links --- */}
      <div className="w-full bg-bone px-8 md:px-10 lg:px-24 py-24 md:py-0 md:h-[388px] lg:h-auto lg:py-24 flex flex-col justify-center">
        <div className="flex flex-col md:flex-row justify-between items-center lg:items-start gap-16 md:gap-0">
          
          {/* Column 1: Brand & Location */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6 md:space-y-4 lg:space-y-10 w-full md:w-1/3 lg:w-1/2">
            <h2 className="text-4xl md:text-3xl lg:text-5xl font-heading font-semibold text-obsidian tracking-tight">
              Dr. Maya Reynolds
            </h2>
            
            <div className="space-y-4 md:space-y-2 lg:space-y-8">
              <div className="space-y-1 text-xl md:text-base lg:text-xl font-body text-obsidian/80">
                <p>Presidio Terrace</p>
                <p>San Francisco, CA</p>
              </div>

              <div className="space-y-1 text-xl md:text-base lg:text-xl font-body text-obsidian">
                <p><a href="mailto:maya@reynolds.com" className="underline underline-offset-4 decoration-clay hover:text-clay transition-colors">maya@reynolds.com</a></p>
                <p><a href="tel:4155550123" className="underline underline-offset-4 decoration-clay hover:text-clay transition-colors">(415) 555-0123</a></p>
              </div>
            </div>
          </div>

          {/* Column 2: Hours */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-4 md:space-y-2 lg:space-y-6 w-full md:w-1/3 lg:pl-64">
             <h3 className="text-3xl md:text-xl lg:text-3xl font-heading font-medium text-obsidian">
               Practice Hours
             </h3>
             <div className="space-y-1 text-xl md:text-base lg:text-xl font-body text-obsidian/80">
               <p>Mon – Thu: 8am – 5pm</p>
               <p>Fri: 9am – 1pm</p>
             </div>
          </div>

          {/* Column 3: Find */}
          <div className="flex flex-col items-center text-center md:items-center lg:items-end lg:text-right space-y-4 md:space-y-2 lg:space-y-6 w-full md:w-1/3">
             <h3 className="text-3xl md:text-xl lg:text-3xl font-heading font-medium text-obsidian">
               Explore
             </h3>
             <div className="flex flex-col space-y-2 text-xl md:text-base lg:text-xl font-body text-obsidian">
               <Link href="#" className="underline underline-offset-4 decoration-clay hover:text-clay transition-colors">Services</Link>
               <Link href="#" className="underline underline-offset-4 decoration-clay hover:text-clay transition-colors">About Dr. Maya</Link>
               <Link href="#" className="underline underline-offset-4 decoration-clay hover:text-clay transition-colors">Resources</Link>
             </div>
          </div>

        </div>
      </div>

      {/* --- BOTTOM PART: Legal & Credits --- */}
      <div className="w-full bg-mist py-10 md:py-6 lg:py-16 px-6 text-center border-t border-obsidian/5">
        <div className="flex flex-col items-center space-y-3 text-obsidian/70">
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-base md:text-sm lg:text-base font-body font-medium underline underline-offset-2 decoration-clay">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Good Faith Estimate</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Disclaimer</Link>
          </div>

          {/* FINAL CREDITS: Anirban Das with LinkedIn Link */}
          <p className="text-base md:text-sm lg:text-base font-body">
            Website Built & Designed by: <a 
              href="https://www.linkedin.com/in/anirban64237" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline underline-offset-2 decoration-clay font-semibold text-obsidian hover:text-clay transition-colors"
            >
              Anirban Das
            </a>
          </p>

          <p className="text-sm md:text-xs lg:text-sm font-body opacity-80">
            © 2024 Dr. Maya Reynolds Clinical Psychology, LLC.
          </p>

        </div>
      </div>

    </footer>
  );
}