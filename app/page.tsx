import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContentSplit from "./components/ContentSplit";
import Specialties from "./components/Specialties";
import WorkWithMe from "./components/WorkWithMe";
import About from "./components/About";
import Office from "./components/Office";
import FAQ from "./components/FAQ";
import ProfessionalBackground from "./components/ProfessionalBackground";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero loads immediately, but with a tiny delay for elegance */}
      <ScrollReveal delay={0.2}>
        <Hero />
      </ScrollReveal>

      <ScrollReveal>
        <ContentSplit />
      </ScrollReveal>

      <ScrollReveal>
        <Specialties />
      </ScrollReveal>

      <ScrollReveal>
        <WorkWithMe />
      </ScrollReveal>

      <ScrollReveal>
        <About />
      </ScrollReveal>

      <ScrollReveal>
        <Office />
      </ScrollReveal>

      <ScrollReveal>
        <FAQ />
      </ScrollReveal>

      <ScrollReveal>
        <ProfessionalBackground />
      </ScrollReveal>

      <Footer />
    </main>
  );
}