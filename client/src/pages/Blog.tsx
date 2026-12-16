import { Fragment, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { X, MessageCircle } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { EncabezadoBlog, FiltroCategorias, normalizar } from "@/components/blog/EncabezadoBlog";
import { BlogCard } from "@/components/blog/BlogCard";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { enlaceWhatsApp } from "@/components/blog/ServiceCta";
import AdSenseBanner, { AD_SLOTS } from "@/components/blog/AdSenseBanner";
import { useSeo } from "@/hooks/use-seo";
import { Skeleton } from "@/components/ui/skeleton";
import { useResumenes } from "@/hooks/use-resumenes";
import type { BlogPost, SiteSettings } from "@shared/schema";

/** Posición en la rejilla (antes de qué artículo) → bloque de AdSense. */
const ANUNCIOS_REJILLA: Record<number, string> = { 5: AD_SLOTS.article2, 11: AD_SLOTS.article3 };

export default function Blog() {
  const { data: posts = [], isFetching } = useResumenes({ refetchOnMount: "always" });
  const { data: settings } = useQuery<SiteSettings>({ queryKey: ["/api/settings"] });

  useSeo({
    title: "Blog: consejos para tinacos y cisternas | MonsterCo",
    description:
      settings?.description ||
      "Guías prácticas para tu tinaco, cisterna y bomba: agua turbia, lodo, sarro, mal olor, precios y cada cuánto lavar.",
    path: "/blog",
  });

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState<string | null>(null);

  // El buscador también busca dentro del texto de los artículos, que pesa mucho: se baja hasta que hace
  // falta (al tocar el buscador). Mientras llega se busca en títulos y resúmenes.
  const [buscando, setBuscando] = useState(false);
  const { data: completos, isLoading: bajandoTextos } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
    enabled: buscando || busqueda.trim() !== "",
  });
  const textos = useMemo(() => new Map(completos?.map((p) => [p.id, p.content])), [completos]);

  const categorias = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category).filter((c): c is string => !!c && c !== "General"))).sort(),
    [posts],
  );

  const filtrando = busqueda.trim() !== "" || categoria !== null;

  const resultados = useMemo(() => {
    const q = normalizar(busqueda.trim());
    return posts.filter((p) => {
      const coincide = !q || normalizar(`${p.title} ${p.excerpt} ${textos.get(p.id) ?? ""}`).includes(q);
      return coincide && (!categoria || p.category === categoria);
    });
  }, [posts, textos, busqueda, categoria]);

  /** Todavía pueden aparecer más resultados. */
  const faltanTextos = busqueda.trim() !== "" && bajandoTextos;

  const destacado = !filtrando ? posts[0] : undefined;
  const rejilla = filtrando ? resultados : posts.slice(1);

  const limpiar = () => {
    setBusqueda("");
    setCategoria(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />

      <main className="flex-1">
        <EncabezadoBlog busqueda={busqueda} onBuscar={setBusqueda} onFocus={() => setBuscando(true)} />

        <div className="container mx-auto max-w-6xl px-4 py-10 md:py-12">
          {categorias.length > 0 && <FiltroCategorias categorias={categorias} activa={categoria} onElegir={setCategoria} />}

          {isFetching && posts.length === 0 ? (
            <>
              <Skeleton className="mb-10 h-[340px] w-full rounded-3xl" />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-80 rounded-2xl" />
                ))}
              </div>
            </>
          ) : (
            <>
              {destacado && (
                <>
                  <FeaturedPost post={destacado} />
                  <AdSenseBanner slot={AD_SLOTS.article1} />
                </>
              )}

              {filtrando && (
                <div className="mb-6 flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-3 text-sm">
                  <span className="text-slate-600">
                    {faltanTextos ? "Buscando artículos" : `${resultados.length} ${resultados.length === 1 ? "artículo" : "artículos"}`}
                    {busqueda.trim() && (
                      <>
                        {" "}
                        sobre <strong className="text-slate-900">“{busqueda.trim()}”</strong>
                      </>
                    )}
                  </span>
                  <button type="button" onClick={limpiar} className="flex items-center gap-1 font-semibold text-primary hover:underline">
                    <X className="h-4 w-4" /> Ver todo
                  </button>
                </div>
              )}

              {rejilla.length === 0 && faltanTextos ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-80 rounded-2xl" />
                  ))}
                </div>
              ) : rejilla.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-200 px-6 py-16 text-center">
                  <p className="font-heading text-xl font-bold text-slate-900">
                    {filtrando ? "No encontramos una guía sobre eso… todavía." : "Pronto publicaremos más guías."}
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-slate-500">
                    Cuéntanos qué le pasa a tu tinaco o cisterna y te decimos qué hacer, sin compromiso.
                  </p>
                  <a
                    href={enlaceWhatsApp(`Hola, tengo una duda con mi tinaco o cisterna: ${busqueda.trim()}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-whatsapp px-6 font-bold text-whatsapp-ink shadow-md hover:bg-whatsapp-hover"
                  >
                    <MessageCircle className="h-5 w-5 fill-current" /> Preguntar por WhatsApp
                  </a>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {rejilla.map((post, i) => (
                    <Fragment key={post.id}>
                      {/* Un anuncio del tamaño de una tarjeta cada dos filas, nunca de primero. */}
                      {!filtrando && ANUNCIOS_REJILLA[i] && <AdSenseBanner slot={ANUNCIOS_REJILLA[i]} variant="rejilla" />}
                      <BlogCard post={post} />
                    </Fragment>
                  ))}
                </div>
              )}
            </>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

