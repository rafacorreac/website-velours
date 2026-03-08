import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { MenuHighlights } from "@/components/sections/MenuHighlights";
import { Story } from "@/components/sections/Story";
import { Experience } from "@/components/sections/Experience";
import { Awards } from "@/components/sections/Awards";
import { Reservations } from "@/components/sections/Reservations";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <MenuHighlights />
        <Story />
        <Experience />
        <Awards />
        <Reservations />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
