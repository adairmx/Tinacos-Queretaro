import { useEffect, useRef } from "react";

const AD_CLIENT = "ca-pub-6155360579424146";
export const ADSENSE_SCRIPT_ID = "google-adsense-script";

export const AD_SLOTS = {
  article1: "6386158878",
  article2: "1820227908",
  article3: "2049513958",
} as const;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** Los anuncios sólo van en el dominio real; las vistas previas de Vercel salían en AdSense como otro sitio. */
const DOMINIOS_CON_ANUNCIOS = ["lavadotinacos.com", "www.lavadotinacos.com"];

function ensureAdSenseScript() {
  if (!DOMINIOS_CON_ANUNCIOS.includes(window.location.hostname)) return;
  if (document.getElementById(ADSENSE_SCRIPT_ID)) return;

  const script = document.createElement("script");
  script.id = ADSENSE_SCRIPT_ID;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`;
  script.async = true;
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);
}

/**
 * Quita un bloque sin que el lector vea brincar el texto: sólo cuando está entero DEBAJO de la pantalla,
 * donde quitarlo no mueve nada de lo que se ve. A la vista se notaría, y arriba tampoco: aunque el
 * navegador sostiene la lectura en su lugar (scroll anchoring), Chrome lo cuenta como brinco (medido el
 * 5 dic 2026: 0.18 a 0.5 de CLS por cada bloque quitado arriba). Devuelve cómo cancelar la espera.
 */
function quitarDebajoDeLaPantalla(bloque: HTMLElement, quitar: () => void): () => void {
  if (!("IntersectionObserver" in window)) {
    quitar();
    return () => undefined;
  }
  const observador = new IntersectionObserver((entradas) => {
    const ultima = entradas[entradas.length - 1];
    const finDePantalla = ultima.rootBounds?.bottom ?? window.innerHeight;
    if (ultima.isIntersecting || ultima.boundingClientRect.top < finDePantalla) return;
    observador.disconnect();
    quitar();
  });
  observador.observe(bloque);
  return () => observador.disconnect();
}

interface AdSenseBannerProps {
  slot: string;
  className?: string;
  /**
   * `rejilla`: dentro de la rejilla de artículos, con la altura de una tarjeta.
   * `chico`: banda horizontal baja (~100 px) para la primera pantalla del celular.
   */
  variant?: "articulo" | "rejilla" | "chico";
}

export default function AdSenseBanner({ slot, className = "", variant = "articulo" }: AdSenseBannerProps) {
  const contenedorRef = useRef<HTMLElement | null>(null);
  const adRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    ensureAdSenseScript();
    const ins = adRef.current;
    const contenedor = contenedorRef.current;
    if (!ins || !contenedor) return;

    const pedir = () => {
      // AdSense marca el bloque con este atributo; evita pedir dos veces el mismo anuncio.
      if (ins.getAttribute("data-adsbygoogle-status")) return;
      try {
        // Debe ser el arreglo global: la cola se procesa cuando termina de cargar el script.
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.warn("AdSense push:", err);
      }
    };

    // Si Google no tiene anuncio (data-ad-status="unfilled") el bloque se quita, pero sólo si todavía está
    // debajo de la pantalla (lo normal: se pide a pantalla y media de distancia). Si la respuesta llega con
    // el bloque ya a la vista o arriba (el de bajo el título, o un lector que baja muy rápido), se vuelve
    // invisible y conserva su espacio. Antes se escondía de golpe y el texto brincaba (CLS).
    let cancelarEspera: (() => void) | undefined;
    const alCambiarEstado = new MutationObserver(() => {
      if (ins.getAttribute("data-ad-status") !== "unfilled") return;
      alCambiarEstado.disconnect();
      contenedor.setAttribute("data-anuncio", "espera");
      cancelarEspera = quitarDebajoDeLaPantalla(contenedor, () => contenedor.setAttribute("data-anuncio", "vacio"));
    });
    alCambiarEstado.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });

    // Con un anuncio por pantalla hay 10 o más en un artículo: se pide cada uno cuando el lector
    // está a una pantalla y media de llegar. Así Google no recibe todos de golpe (llena menos y cuenta
    // impresiones que nadie ve) y los que llegan vacíos se colapsan antes de que el lector pase por ahí.
    let observador: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observador = new IntersectionObserver(
        (entradas) => {
          if (entradas.some((e) => e.isIntersecting)) {
            observador?.disconnect();
            pedir();
          }
        },
        { rootMargin: "150% 0px" },
      );
      observador.observe(ins);
    } else {
      pedir();
    }

    return () => {
      observador?.disconnect();
      alCambiarEstado.disconnect();
      cancelarEspera?.();
    };
  }, []);

  // El espacio se aparta desde antes para que el texto no brinque cuando llega el anuncio. Va en un
  // contenedor propio (`anuncio-espacio`, en index.css) y no sólo en el <ins>: a los vacíos Google les
  // pone alto 0 y a los llenos el alto que él decide (medido en el sitio el 5 dic 2026: un cuadro del
  // ancho de la pantalla en celular, 280 px en pantallas anchas), que es justo lo que se aparta.
  const rejilla = variant === "rejilla";
  const chico = variant === "chico";
  const contenedor = rejilla
    ? "flex flex-col justify-center rounded-2xl border border-slate-200 bg-slate-50/60 p-3"
    : chico
      ? "mb-6"
      : "mx-auto my-10 max-w-3xl";
  return (
    <aside
      ref={contenedorRef}
      aria-label="Publicidad"
      className={`adsense-container not-prose clear-both w-full text-center ${contenedor} ${className}`}
    >
      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-slate-400">Publicidad</span>
      <div className={chico ? "min-h-[100px]" : "anuncio-espacio"}>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{
            display: "block",
            width: "100%",
            ...(chico ? { height: "100px" } : { minHeight: rejilla ? "280px" : "250px" }),
          }}
          data-ad-client={AD_CLIENT}
          data-ad-slot={slot}
          data-ad-format={chico ? "horizontal" : "auto"}
          // En el chico no: Google lo agrandaría a lo ancho y alto de la pantalla y empujaría el artículo.
          data-full-width-responsive={chico ? "false" : "true"}
        />
      </div>
    </aside>
  );
}
