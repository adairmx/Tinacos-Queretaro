import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { NEGOCIO, PRECIOS, pesos, type Precio } from "@shared/seo";

/** Nombre corto de cada servicio para el botón; el monto y el nombre largo salen de la lista única del sitio. */
const ETIQUETAS_CORTAS: Record<Precio["id"], string> = {
  tinaco: "Tinaco",
  duo: "Tinaco + cisterna",
  cisterna: "Cisterna",
};

const OPCIONES = (["tinaco", "duo", "cisterna"] as const).map((id) => ({
  ...PRECIOS.find((p) => p.id === id)!,
  etiqueta: ETIQUETAS_CORTAS[id],
}));

/** Mensaje ya escrito: servicio y ciudad listos, y dos renglones para que la persona complete en WhatsApp. */
export function mensajeDeCotizacion(servicio: Pick<Precio, "nombre" | "precio">, ciudad: string) {
  return [
    `Hola, quiero agendar un servicio en ${ciudad}.`,
    `Servicio: ${servicio.nombre} (${pesos(servicio.precio)})`,
    "Colonia: ",
    "Día preferido: ",
  ].join("\n");
}

/**
 * Cotizador de dos toques para el encabezado de las ciudades: se elige el servicio (ya se ve su precio)
 * y el botón abre WhatsApp con el mensaje armado. No pide datos ni guarda nada: el contacto sigue en WhatsApp.
 * Va sobre fondo oscuro.
 */
export default function CotizadorRapido({ ciudad }: { ciudad: string }) {
  const [elegido, setElegido] = useState<Precio["id"]>("duo");
  const servicio = OPCIONES.find((o) => o.id === elegido)!;
  const enlace = `${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensajeDeCotizacion(servicio, ciudad))}`;

  return (
    <div data-boton="cotizador">
      <p id="cotizador-titulo" className="mb-2 text-xs md:text-sm font-semibold text-white/90 drop-shadow-md">
        Elige tu servicio y agenda por WhatsApp
      </p>
      <div role="radiogroup" aria-labelledby="cotizador-titulo" className="grid grid-cols-3 gap-2 mb-3 md:mb-4">
        {OPCIONES.map(({ id, etiqueta, precio }) => {
          const activo = id === elegido;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() => setElegido(id)}
              className={`relative flex min-h-14 flex-col items-center justify-center rounded-xl px-1 py-2 text-foreground shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                activo ? "bg-white ring-[3px] ring-accent" : "bg-white/80 hover:bg-white"
              }`}
            >
              {activo && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-slate-950 shadow">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
              )}
              <span className="text-[0.7rem] font-semibold leading-tight text-slate-600">{etiqueta}</span>
              <span className="font-heading text-lg font-extrabold leading-tight text-primary">
                ${precio.toLocaleString("en-US")}
              </span>
            </button>
          );
        })}
      </div>

      <a
        href={enlace}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-whatsapp px-4 text-lg font-bold text-whatsapp-ink shadow-xl transition hover:bg-whatsapp-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="h-6 w-6 flex-shrink-0 fill-current" aria-hidden="true" />
        Agendar por WhatsApp
      </a>
    </div>
  );
}
