import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { ProjectSection } from "@/components/sections/ProjectSection";
import { Benefits } from "@/components/sections/Benefits";
import { Lots } from "@/components/sections/Lots";
import { Location } from "@/components/sections/Location";
import { Gallery } from "@/components/sections/Gallery";
import { Investment } from "@/components/sections/Investment";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFab } from "@/components/sections/WhatsAppFab";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProjectSection />
        <Benefits />
        <Lots />
        <Location />
        <Gallery />
        <Investment />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
