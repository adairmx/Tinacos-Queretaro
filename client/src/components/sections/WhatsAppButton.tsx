import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhatsAppButtonProps {
  /** En celular estorba donde ya está la barra fija de Llamar / WhatsApp. */
  soloEscritorio?: boolean;
}

export default function WhatsAppButton({ soloEscritorio = false }: WhatsAppButtonProps) {
  return (
    <div data-boton="flotante" className={`fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500 ${soloEscritorio ? "hidden md:block" : ""}`}>
      <Button
        size="icon"
        className="h-16 w-16 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-whatsapp-ink [&_svg]:size-9 shadow-[0_4px_14px_rgba(37,211,102,0.5)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)] hover:scale-110 transition-all duration-300 p-0"
        asChild
      >
        <a 
          href="https://wa.me/5214425016667?text=Hola,%20quiero%20cotizar%20mi%20servicio"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="fill-current" aria-hidden="true" />
        </a>
      </Button>
      <span className="absolute -top-10 right-0 bg-white px-3 py-1 rounded-lg shadow-lg text-xs font-bold text-foreground whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none animate-bounce hidden md:block">
        ¡Cotiza aquí!
      </span>
    </div>
  );
}
