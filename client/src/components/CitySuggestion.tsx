import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, MapPin, X } from "lucide-react";
import { citiesData } from "@shared/cities";

export const DISMISSED_KEY = "ciudad-sugerida:cerrada";
const QUERETARO = "queretaro";

interface Suggestion {
  name: string;
  href: string;
}

function toSuggestion(slug: string | null | undefined): Suggestion | null {
  if (slug === QUERETARO) return { name: "Querétaro", href: "/" };
  const city = slug && Object.hasOwn(citiesData, slug) ? citiesData[slug] : undefined;
  return city ? { name: city.name, href: `/${city.slug}` } : null;
}

function wasDismissed() {
  try {
    return localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

/** El alto de la franja: dos renglones en celular, uno desde 640 px. El hueco apartado mide lo mismo. */
export const ALTO = "min-h-14 sm:min-h-10";

/**
 * Franja que ofrece la página de la ciudad desde donde se conecta la visita.
 * Es una invitación y no un salto automático: la ubicación por conexión falla seguido con datos móviles.
 * ?ciudad=cdmx la muestra sin consultar la ubicación, para probarla.
 *
 * `reservarEspacio`: aparta el alto de la franja desde el primer momento, para que no empuje la página
 * cuando llega la respuesta de la ubicación (en el blog movía todo 40 px con el lector ya leyendo). Si al
 * final no hay ciudad que sugerir, el hueco se queda: quitarlo también movería la página.
 */
export default function CitySuggestion({
  currentCity,
  reservarEspacio = false,
}: {
  currentCity?: string;
  reservarEspacio?: boolean;
}) {
  const [forced] = useState(() => new URLSearchParams(window.location.search).get("ciudad"));
  const [suggestion, setSuggestion] = useState<Suggestion | null>(() => toSuggestion(forced));
  // Sólo hay algo que apartar si la franja puede salir: no la forzaron por URL ni la cerraron antes.
  const [hueco, setHueco] = useState(() => reservarEspacio && !forced && !wasDismissed());

  useEffect(() => {
    if (forced || wasDismissed()) return;

    const controller = new AbortController();
    fetch("/api/geo", { signal: controller.signal })
      .then((response) => response.json())
      .then(({ city }: { city: string | null }) => {
        if (city !== (currentCity ?? null)) setSuggestion(toSuggestion(city));
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [currentCity, forced]);

  if (!suggestion) return hueco ? <div aria-hidden className={ALTO} /> : null;

  const dismiss = () => {
    setSuggestion(null);
    setHueco(false);
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Sin almacenamiento solo se oculta en esta visita.
    }
  };

  return (
    <div className="bg-accent text-slate-950" data-testid="city-suggestion">
      <div className={`container mx-auto flex items-center justify-center gap-1 px-4 py-2 text-sm ${ALTO}`}>
        <Link to={suggestion.href} className="flex min-h-11 min-w-0 items-center gap-1.5 font-semibold leading-5 hover:underline">
          <MapPin className="h-4 w-4 flex-shrink-0" />
          {/* En celular no cabe en un renglón: parte en dos parejos en vez de cortarse con «…». */}
          <span className="text-balance">Lavado de tinacos y cisternas en {suggestion.name}</span>
          <span className="hidden whitespace-nowrap font-bold sm:inline">· Ver servicio</span>
          <ChevronRight className="h-4 w-4 flex-shrink-0" />
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Cerrar sugerencia de ciudad"
          className="-my-2.5 -mr-3 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full hover:bg-white/20"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
