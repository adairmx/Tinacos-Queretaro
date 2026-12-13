import { Calendar, ChevronRight, Clock, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import AdSenseBanner, { AD_SLOTS } from "@/components/blog/AdSenseBanner";
import { onCoverError } from "@/lib/coverImage";
import type { BlogPost } from "@shared/schema";

/*
 * La primera pantalla de un artículo. Va aparte porque también se dibuja al construir el sitio
 * (`src/arranque.tsx`), con marcas en lugar de los datos; `api/page.ts` las llena para que el artículo se
 * vea antes de que cargue la app. Si aquí se usa un dato nuevo del artículo, hay que darle su marca allá.
 */

type Datos = Pick<BlogPost, "title" | "excerpt" | "category" | "date" | "readingTime">;

export function EncabezadoArticulo({
  post,
  esCelular,
  onShare,
  claseAnuncio = "mt-5",
}: {
  post: Datos;
  esCelular: boolean;
  onShare?: () => void;
  claseAnuncio?: string;
}) {
  return (
    <header className="border-b border-slate-100 bg-gradient-to-b from-sky-50/80 to-background">
      <div className="container mx-auto max-w-6xl px-4 pb-8 pt-8 md:pb-10 md:pt-12">
        <nav className="mb-2 flex flex-wrap items-center gap-1.5 text-sm text-slate-500" aria-label="Ruta">
          <Link to="/blog" className="inline-flex min-h-11 items-center font-medium hover:text-primary">
            Blog
          </Link>
          {post.category && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <span>{post.category}</span>
            </>
          )}
        </nav>
        <div className="max-w-3xl">
          <h1 className="font-heading text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 md:text-5xl">
            {post.title}
          </h1>
          {/* Sólo en celular (Adair lo pidió justo bajo el título, en la primera pantalla). Se monta sólo
              ahí y no se esconde con CSS: AdSense marca error si le piden llenar un espacio oculto. */}
          {esCelular && <AdSenseBanner slot={AD_SLOTS.article1} variant="chico" className={claseAnuncio} />}
          {post.excerpt && <p className="mt-4 text-lg leading-relaxed text-slate-600 md:text-xl">{post.excerpt}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-2 font-semibold text-slate-700">
              <img src="/favicon.png" alt="" className="h-7 w-7 rounded-full bg-white object-contain p-0.5 shadow-sm" />
              Equipo técnico MonsterCo
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {post.date}
            </span>
            {post.readingTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {post.readingTime} min de lectura
              </span>
            )}
            <button type="button" onClick={onShare} className="flex min-h-11 items-center gap-1.5 font-medium hover:text-primary">
              <Share2 className="h-4 w-4" /> Compartir
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

/* La portada suele traer el título escrito, que ya está arriba: en celular se recorta a una franja (queda el
   título, sin la etiqueta ni la firma) para no gastar media pantalla. El marco con su proporción aparta el
   espacio antes de que cargue la imagen. */
export function PortadaArticulo({ post }: { post: Pick<BlogPost, "title" | "image"> }) {
  return (
    <div className="mb-10 aspect-[3/1] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-lg sm:aspect-video">
      <img
        src={post.image}
        alt={post.title}
        width={1200}
        height={675}
        fetchPriority="high"
        onError={onCoverError}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
