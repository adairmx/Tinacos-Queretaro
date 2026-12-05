import { useSeo } from "@/hooks/use-seo";
import { DESCRIPCION_PORTADA, TITULO_PORTADA } from "@shared/seo";
import Navbar from "@/components/sections/Navbar";
import CitySuggestion from "@/components/CitySuggestion";
import HeroClassic from "@/components/sections/HeroClassic";
import Services from "@/components/sections/Services";
import ServiceZones from "@/components/sections/ServiceZones";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";
import MobileActionFooter from "@/components/sections/MobileActionFooter";
import Reviews from "@/components/sections/Reviews";

export default function Home() {
  useSeo({
    title: TITULO_PORTADA,
    description: DESCRIPCION_PORTADA,
    path: "/",
  });

  return (
    <div className="min-h-screen bg-background font-sans pb-16 md:pb-0">
      <Navbar />
      <CitySuggestion currentCity="queretaro" />
      <main>
        <HeroClassic />
        <Reviews />
        {/* Precios va justo después de las reseñas: quien ya confía quiere saber cuánto cuesta. Sólo cambió el orden. */}
        <Pricing />
        <Services />
        <ServiceZones />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton soloEscritorio />
      <MobileActionFooter />
    </div>
  );
}
