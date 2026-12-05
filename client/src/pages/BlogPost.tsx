import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Share2, Clock, ChevronRight } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import CitySuggestion from "@/components/CitySuggestion";
import Footer from "@/components/sections/Footer";
import NotFound from "@/pages/not-found";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import AuthorProfile from "@/components/blog/AuthorProfile";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { AvisoEnArticulo, TarjetaServicio } from "@/components/blog/ServiceCta";
import AdSenseBanner, { AD_SLOTS } from "@/components/blog/AdSenseBanner";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import type { Element, ElementContent } from "hast";
import remarkGfm from "remark-gfm";
import { useSeo } from "@/hooks/use-seo";
import { articuloLd } from "@shared/seo";
import { onCoverError } from "@/lib/coverImage";
import { splitArticle } from "@/lib/splitArticle";
import type { BlogPost as BlogPostType } from "@shared/schema";

/** El texto de un nodo del árbol que entrega react-markdown. */
function textoDe(nodo: ElementContent): string {
  if (nodo.type === "text") return nodo.value;
  return nodo.type === "element" ? nodo.children.map(textoDe).join("") : "";
}

/**
 * Ancho cómodo de una tabla, en px: el que deja cada celda en unos tres renglones como máximo (letra de
 * 15 px ≈ 7.5 px por carácter, más 32 px de relleno). Una tabla de celdas cortas da menos que el ancho
 * del celular y se queda como está; una de frases largas da más y entonces se desliza de lado.
 */
function anchoComodo(tabla: Element | undefined): number {
  const columnas: number[] = [];
  const recorrer = (nodo: Element) => {
    for (const hijo of nodo.children) {
      if (hijo.type !== "element") continue;
      if (hijo.tagName !== "tr") {
        recorrer(hijo);
        continue;
      }
      hijo.children
        .filter((celda): celda is Element => celda.type === "element")
        .forEach((celda, i) => {
          const texto = textoDe(celda).trim();
          const palabraMasLarga = Math.max(0, ...texto.split(/\s+/).map((palabra) => palabra.length));
          const caracteres = Math.max(10, palabraMasLarga, Math.min(28, Math.ceil(texto.length / 3)));
          columnas[i] = Math.max(columnas[i] ?? 0, caracteres);
        });
    }
  };
  if (tabla) recorrer(tabla);
  return columnas.reduce((suma, caracteres) => suma + Math.round(caracteres * 7.5) + 32, 0);
}

const markdownComponents: Components = {
  // El título ya va en el encabezado: un # dentro del texto se pinta como subtítulo.
  h1: ({ node, children, ...props }) => (
    <h2 {...props} className="mb-4 mt-2 font-heading text-2xl font-bold leading-snug text-slate-900 md:text-[28px]">
      {children}
    </h2>
  ),
  p:({ node, children, ...props }) => (
    <p {...props} className="mb-6 text-[17px] leading-8 text-slate-700">
      {children}
    </p>
  ),
  h2: ({ node, children, ...props }) => (
    <h2
      {...props}
      className="mb-4 mt-12 scroll-mt-24 border-l-4 border-accent pl-4 font-heading text-2xl font-bold leading-snug text-slate-900 md:text-[28px]"
    >
      {children}
    </h2>
  ),
  h3: ({ node, children, ...props }) => (
    <h3 {...props} className="mb-3 mt-8 scroll-mt-24 font-heading text-xl font-bold text-slate-900">
      {children}
    </h3>
  ),
  ul: ({ node, children, ...props }) => (
    <ul {...props} className="mb-6 list-disc space-y-2 pl-6 text-[17px] leading-8 text-slate-700 marker:text-primary">
      {children}
    </ul>
  ),
  ol: ({ node, children, ...props }) => (
    <ol {...props} className="mb-6 list-decimal space-y-2 pl-6 text-[17px] leading-8 text-slate-700 marker:font-bold marker:text-primary">
      {children}
    </ol>
  ),
  li: ({ node, children, ...props }) => (
    <li {...props} className="pl-1">
      {children}
    </li>
  ),
  strong: ({ node, children, ...props }) => (
    <strong {...props} className="font-bold text-slate-900">
      {children}
    </strong>
  ),
  a: ({ node, children, ...props }) => (
    <a {...props} className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
      {children}
    </a>
  ),
  img: ({ node, ...props }) => <img {...props} loading="lazy" className="my-8 w-full rounded-2xl shadow-md" />,
  blockquote: ({ node, children, ...props }) => (
    <blockquote {...props} className="my-8 rounded-r-2xl border-l-4 border-primary bg-sky-50 px-5 py-4 text-slate-700 [&>p]:mb-0">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-slate-200" />,
  // Tablas (precios, comparativas): en celular no se aprietan al ancho de la pantalla; guardan su ancho
  // cómodo y, si no caben, se deslizan de lado dentro de su marco (con una sombra en la orilla donde hay
  // más: `tabla-deslizable`, en index.css). La página no se mueve de lado.
  table: ({ node, children, ...props }) => (
    <div
      role="region"
      aria-label="Tabla: desliza de lado para verla completa"
      tabIndex={0}
      className="tabla-deslizable my-8 overflow-x-auto overscroll-x-contain rounded-2xl border border-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <table
        {...props}
        style={{ "--ancho-comodo": `${anchoComodo(node)}px` } as CSSProperties}
        className="w-full border-collapse text-left text-[15px] leading-6 text-slate-700 max-sm:min-w-[var(--ancho-comodo)]"
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ node, children, ...props }) => (
    <thead {...props} className="bg-sky-50 font-heading text-slate-900">
      {children}
    </thead>
  ),
  th: ({ node, children, ...props }) => (
    <th {...props} className="border-b border-slate-200 px-4 py-3 font-bold">
      {children}
    </th>
  ),
  td: ({ node, children, ...props }) => (
    <td {...props} className="border-b border-slate-100 px-4 py-3 align-top">
      {children}
    </td>
  ),
};

const ANUNCIOS = [AD_SLOTS.article1, AD_SLOTS.article2, AD_SLOTS.article3];

/**
 * Cuánto texto cabe en una pantalla de este aparato, para meter un anuncio por pantalla (lo pidió Adair).
 * Letra de 17 px (≈ 9.2 px por carácter, medido en el sitio) y renglones de 32 px, en una columna de 44rem como máximo.
 */
function medidaDePantalla() {
  const ancho = Math.min(window.innerWidth - 32, 704);
  const celular = window.matchMedia(CONSULTA_CELULAR).matches;
  return {
    charsPerLine: Math.max(30, Math.floor(ancho / 9.2)),
    // El 80 % de la pantalla es texto; el resto, el anuncio que viene.
    linesPerPart: Math.max(12, Math.floor((window.innerHeight * 0.8) / 32)),
    // Portada 16:9 con su margen, y en celular también el índice plegado.
    startLines: Math.round((ancho * 0.5625 + 40 + (celular ? 90 : 0)) / 32),
  };
}

/** Menos de 1024 px: el mismo corte en que desaparece la columna lateral. */
const CONSULTA_CELULAR = "(max-width: 1023px)";

function useEsCelular() {
  const [esCelular, setEsCelular] = useState(() => window.matchMedia(CONSULTA_CELULAR).matches);
  useEffect(() => {
    const consulta = window.matchMedia(CONSULTA_CELULAR);
    const cambiar = () => setEsCelular(consulta.matches);
    consulta.addEventListener("change", cambiar);
    return () => consulta.removeEventListener("change", cambiar);
  }, []);
  return esCelular;
}

const Markdown = ({ texto }: { texto: string }) => (
  <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
    {texto}
  </ReactMarkdown>
);

/** El queryFn lanza `Error("404: ...")` cuando la API contesta 404. */
function esNoEncontrado(err: unknown) {
  return err instanceof Error && err.message.startsWith("404:");
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const queryClient = useQueryClient();

  useEffect(() => {
    return () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
    };
  }, [queryClient]);

  // Sólo un 404 de la API significa que el artículo no existe. Cualquier otra falla (red lenta,
  // arranque en frío, error 500) se reintenta y nunca muestra la página 404, porque esa pone
  // "noindex" y Google sacaría del índice un artículo que sí existe.
  const { data: post, isLoading, error } = useQuery<BlogPostType>({
    queryKey: [`/api/blog/${slug}`],
    enabled: !!slug,
    retry: (intentos, err) => !esNoEncontrado(err) && intentos < 4,
    retryDelay: (intento) => Math.min(1000 * 2 ** intento, 8000),
  });
  const noExiste = esNoEncontrado(error);

  const { data: allPosts = [] } = useQuery<BlogPostType[]>({
    queryKey: ["/api/blog"],
  });

  const esCelular = useEsCelular();

  // Se mide una sola vez: si se recalculara al girar el teléfono, los anuncios ya pedidos cambiarían de lugar.
  const [medida] = useState(medidaDePantalla);
  const partes = useMemo(
    () => (post?.content ? splitArticle(post.content, medida) : []),
    [post?.content, medida],
  );
  // En celular el primero (article1) ya va bajo el título: los de en medio empiezan en el siguiente
  // para que dos seguidos no sean del mismo bloque.
  const primerAnuncio = esCelular ? 1 : 0;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post?.title, text: post?.excerpt, url: window.location.href }).catch(() => undefined);
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  useSeo({
    title: post ? `${post.title} | MonsterCo` : undefined,
    description: post?.excerpt,
    path: slug ? `/blog/${slug}` : undefined,
    image: post?.image,
    type: "article",
    // Los mismos datos que entrega el servidor (api/page.ts).
    jsonLd: post ? articuloLd(post) : undefined,
  });

  if (isLoading || (!post && !noExiste)) {
    return (
      <div className="flex min-h-screen flex-col bg-background font-sans">
        <Navbar />
        <main className="flex-1 py-12">
          <div className="container mx-auto max-w-6xl px-4">
            <Skeleton className="mb-4 h-4 w-40" />
            <Skeleton className="mb-4 h-12 w-3/4" />
            <Skeleton className="mb-10 h-5 w-1/2" />
            <Skeleton className="mb-8 aspect-[3/1] w-full max-w-3xl rounded-2xl sm:aspect-video" />
            <div className="max-w-3xl space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) return <NotFound />;

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <ReadingProgress />
      <Navbar />
      <CitySuggestion reservarEspacio />

      <main className="flex-1">
        {/* Encabezado */}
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
              {esCelular && <AdSenseBanner slot={AD_SLOTS.article1} variant="chico" className="mt-5" />}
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
                <button type="button" onClick={handleShare} className="flex min-h-11 items-center gap-1.5 font-medium hover:text-primary">
                  <Share2 className="h-4 w-4" /> Compartir
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Artículo + columna lateral */}
        <div className="container mx-auto max-w-6xl px-4 py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          {/* ~70 caracteres por línea: lo más cómodo para leer de corrido. */}
          <article className="mx-auto min-w-0 max-w-[44rem] lg:mx-0">
            {/* La portada suele traer el título escrito, que ya está arriba: en celular se recorta a una
                franja (queda el título, sin la etiqueta ni la firma) para no gastar media pantalla. El marco
                con su proporción aparta el espacio antes de que cargue la imagen. */}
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

            <TableOfContents variant="movil" />

            {/* Un anuncio por pantalla de lectura, también al final. splitArticle corta entre secciones o
                párrafos, nunca pegado a un título ni a media lista. Los tres bloques se turnan. */}
            {partes.map((parte, i) => (
              <section key={i}>
                <Markdown texto={parte} />
                <AdSenseBanner slot={ANUNCIOS[(i + primerAnuncio) % ANUNCIOS.length]} />
              </section>
            ))}

            <div className="mt-12">
              <AvisoEnArticulo titulo={post.title} />
            </div>

            <div className="mt-10">
              <AuthorProfile />
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              <TableOfContents />
              <TarjetaServicio titulo={post.title} compacta />
            </div>
          </aside>
        </div>

        {allPosts.length > 1 && (
          <div className="border-t border-slate-100 bg-slate-50/60">
            <div className="container mx-auto max-w-6xl px-4 py-14">
              <RelatedPosts currentPost={post} allPosts={allPosts} />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
