import { Search, X } from "lucide-react";
import { TarjetaServicio } from "@/components/blog/ServiceCta";

/** Problemas que la gente busca; cada uno filtra los artículos por esas palabras. */
const SINTOMAS = [
  { etiqueta: "Agua turbia", buscar: "turbia" },
  { etiqueta: "Lodo en el fondo", buscar: "lodo" },
  { etiqueta: "Sarro", buscar: "sarro" },
  { etiqueta: "Mal olor o agua amarilla", buscar: "olor" },
  { etiqueta: "No sube el agua", buscar: "sube" },
  { etiqueta: "¿Cuánto cuesta?", buscar: "cuesta" },
];

export const normalizar = (texto: string) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

interface EncabezadoBlogProps {
  busqueda: string;
  onBuscar: (busqueda: string) => void;
  onFocus?: () => void;
}

/** Lo primero que se ve en /blog. También lo dibuja `arranque.tsx` para que salga desde el HTML. */
export function EncabezadoBlog({ busqueda, onBuscar, onFocus }: EncabezadoBlogProps) {
  return (
    <section className="border-b border-slate-100 bg-gradient-to-b from-sky-50 via-sky-50/40 to-background">
      <div className="container mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">Guías MonsterCo</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
            {/* Con <br> y no con un bloque aparte: así Chrome cuenta el título entero como lo más grande de la
                pantalla (LCP) y no vuelve a contar cuando la app reemplaza la primera pantalla del HTML. */}
            Agua limpia en casa,
            <br />
            <span className="text-primary">sin adivinar qué hacer.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
            Guías sobre tinacos, cisternas y bombas, escritas por quienes los lavan todos los días.
          </p>

          <div className="relative mt-7 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => onBuscar(e.target.value)}
              onFocus={onFocus}
              placeholder="¿Qué le pasa a tu tinaco o cisterna?"
              aria-label="Buscar en el blog"
              className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-12 text-base shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => onBuscar("")}
                aria-label="Borrar búsqueda"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {SINTOMAS.map((s) => {
              const activo = normalizar(busqueda) === s.buscar;
              return (
                <button
                  key={s.buscar}
                  type="button"
                  onClick={() => onBuscar(activo ? "" : s.buscar)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                    activo
                      ? "border-primary bg-primary text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  {s.etiqueta}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:block">
          <TarjetaServicio />
        </div>
      </div>
    </section>
  );
}

interface FiltroCategoriasProps {
  categorias: string[];
  activa: string | null;
  onElegir: (categoria: string | null) => void;
}

export function FiltroCategorias({ categorias, activa, onElegir }: FiltroCategoriasProps) {
  return (
    <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      <button
        type="button"
        onClick={() => onElegir(null)}
        className={`inline-flex min-h-11 flex-shrink-0 items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
          activa === null ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
        }`}
      >
        Todo
      </button>
      {categorias.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onElegir(activa === c ? null : c)}
          className={`inline-flex min-h-11 flex-shrink-0 items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
            activa === c ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
