import { Check, PhoneCall, ShieldCheck, Sparkles, Star } from "lucide-react";
import type { CitySEOData } from "@shared/cities";
import { Button } from "@/components/ui/button";
import CotizadorRapido from "@/components/sections/CotizadorRapido";
import HeroImage from "@/components/sections/HeroImage";

/**
 * Primera pantalla de una ciudad. Va en su archivo porque también se dibuja al construir el sitio
 * (`src/arranque.tsx`) para que se vea antes de que cargue la app: lo que cambie aquí cambia en los dos.
 */
export default function HeroCiudad({ city }: { city: CitySEOData }) {
  // En celular va compacto: título, calificación, precios y WhatsApp caben sin bajar (360 × 740).
  return (
    <section data-boton="encabezado" className="relative md:min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <HeroImage alt={`Lavado de tinacos y cisternas en ${city.name}`} />
        <div className="absolute inset-0 bg-primary/50 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <div className="container relative z-10 px-4 mx-auto text-center text-white pt-5 pb-8 md:py-16">
        <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-accent text-white text-xs md:text-sm font-bold mb-3 md:mb-6 shadow-md">
          <Sparkles className="h-4 w-4" />
          <span>{city.heroBadge}</span>
        </div>

        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-tight mb-2 md:mb-5 drop-shadow-lg">
          {city.heroHeading} <br />
          <span className="text-secondary">{city.heroHighlight}</span>
        </h1>

        {/* La calificación sube junto al título; antes iba hasta abajo de los botones. */}
        <p className="mb-3 md:mb-5 flex items-center justify-center gap-1.5 text-sm md:text-base font-semibold text-white drop-shadow-md">
          <Star className="h-4 w-4 text-amber-400 fill-amber-400" aria-hidden="true" /> 4.9/5 Calificación
        </p>

        <p className="text-[0.95rem] md:text-xl text-white/95 max-w-3xl mx-auto mb-4 md:mb-8 drop-shadow-md leading-snug md:leading-relaxed">
          {city.heroSubtitle}
        </p>

        {/* Cotizador de dos toques: se elige el servicio (con su precio a la vista) y se abre WhatsApp con el mensaje armado. */}
        <div className="flex flex-col gap-3 max-w-md mx-auto">
          <CotizadorRapido ciudad={city.name} />

          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/50 backdrop-blur-md h-14 w-full font-bold flex items-center justify-center gap-2 rounded-2xl"
            asChild
          >
            <a href="tel:+524425016667">
              <PhoneCall className="h-5 w-5" />
              Llamar Directo
            </a>
          </Button>
        </div>

        {/* Badges de confianza */}
        <div className="mt-4 md:mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs md:text-sm font-semibold text-white/90">
          <span className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-green-400" /> Cero anticipos
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-cyan-400" /> Garantía de agua pura
          </span>
        </div>
      </div>
    </section>
  );
}
