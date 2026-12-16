import type { VercelRequest, VercelResponse } from "@vercel/node";
import { micromark } from "micromark";
import { gfm, gfmHtml } from "micromark-extension-gfm";
import { articulo, resumenes } from "./_lib/lecturas.js";
import type { BlogPost, ResumenArticulo } from "../shared/schema.js";
import { citiesData, type CitySEOData } from "../shared/cities.js";
import {
  DESCRIPCION_BLOG,
  NEGOCIO,
  SITE_URL,
  TITULO_BLOG,
  articuloLd,
  blogLd,
  ciudadLd,
  fechasArticulo,
  grafo,
  ldTexto,
  migasLd,
  organizacionLd,
  paginaLd,
  sitioLd,
  urlAbsoluta,
} from "../shared/seo.js";
import {
  articuloHtml,
  blogHtml,
  ciudadHtml,
  conArranque,
  conContenido,
  escapar,
  noEncontradaHtml,
  terminosHtml,
  type Arranque,
} from "../shared/seo-html.js";

const SITE_NAME = "MonsterCo Lavado de Tinacos";

const SOCIAL_AND_TITLE_TAGS =
  /\s*<(?:title>[\s\S]*?<\/title>|meta\s+(?:name="(?:description|robots|twitter:[^"]+)"|property="og:[^"]+")[^>]*>|link\s+rel="canonical"[^>]*>)/g;

// La plantilla es la portada: trae la ubicación y los datos estructurados de Querétaro.
const PORTADA_LOCAL_TAGS =
  /\s*<(?:meta\s+name="(?:geo\.[^"]+|ICBM)"[^>]*>|script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>)/g;

let cachedShell: string | undefined;

/** Un archivo del sitio ya construido. */
async function archivoDelSitio(nombre: string) {
  // PAGE_SHELL_ORIGIN sólo sirve para probar en local contra el build (`dist/public`).
  const origin =
    process.env.PAGE_SHELL_ORIGIN ||
    (process.env.VERCEL_ENV === "production" || !process.env.VERCEL_URL ? SITE_URL : `https://${process.env.VERCEL_URL}`);
  const response = await fetch(`${origin}/${nombre}`);
  if (!response.ok) throw new Error(`${nombre} respondió ${response.status}`);
  return response;
}

async function loadShell(): Promise<string> {
  cachedShell ??= await (await archivoDelSitio("index.html")).text();
  return cachedShell;
}

/** Primeras pantallas dibujadas al construir el sitio (ver `vite-plugin-arranque.ts`). */
interface Arranques {
  /** Precarga de la foto de fondo del encabezado (portada y ciudades). */
  fondo: string;
  ciudades: Record<string, string>;
  /** Con marcas `__AR_…__`, igual que `blog` (marcas del artículo destacado). */
  articulo: string;
  blog: string;
}

let cachedArranques: Arranques | undefined;

/** Si no se puede leer, la página sale igual que siempre: sólo tarda más en verse. */
async function loadArranques(): Promise<Arranques | undefined> {
  try {
    cachedArranques ??= (await (await archivoDelSitio("arranque.json")).json()) as Arranques;
  } catch (error) {
    console.error("Arranque error:", error);
  }
  return cachedArranques;
}

/** Llena las marcas de una plantilla con los datos de un artículo, con su foto por delante. */
function arranqueConDatos(ruta: string, plantilla: string | undefined, datos: Record<string, string>): Arranque | undefined {
  // Si falta algo, la app acomodaría la pantalla distinto y brincaría: mejor sin primera pantalla.
  if (!plantilla || Object.values(datos).some((valor) => !valor)) return undefined;
  return {
    ruta,
    html: plantilla.replace(/__AR_([A-Z]+)__/g, (marca, nombre) => (nombre in datos ? escapar(datos[nombre]) : marca)),
    precargas: [`<link rel="preload" as="image" href="${escapar(datos.IMAGEN)}" fetchpriority="high" data-arranque />`],
  };
}

/** La plantilla del artículo con sus datos, y la portada del artículo por delante. */
function arranqueDeArticulo(arranques: Arranques | undefined, post: BlogPost): Arranque | undefined {
  const datos: Record<string, string> = {
    TITULO: post.title,
    EXTRACTO: post.excerpt,
    CATEGORIA: post.category,
    FECHA: post.date,
    MINUTOS: String(post.readingTime || ""),
    IMAGEN: post.image,
  };
  return arranqueConDatos(`/blog/${post.slug}`, arranques?.articulo, datos);
}

/** La lista del blog, con su artículo destacado (el más nuevo). */
function arranqueDeBlog(arranques: Arranques | undefined, [post]: ResumenArticulo[]): Arranque | undefined {
  if (!post) return undefined;
  return arranqueConDatos("/blog", arranques?.blog, {
    SLUG: post.slug,
    TITULO: post.title,
    EXTRACTO: post.excerpt,
    MINUTOS: String(post.readingTime || ""),
    IMAGEN: post.image,
  });
}

/** Los datos del artículo dentro de la página: la app pinta con ellos sin esperar a `/api/blog/<slug>`. */
const conDatosDeArticulo = (html: string, post: BlogPost) =>
  html.replace(
    "</body>",
    () => `  <script type="application/json" id="datos-articulo">${JSON.stringify(post).replace(/</g, "\\u003c")}</script>\n  </body>`,
  );

/** Lo mismo para la lista del blog: las tarjetas, sin el texto de los artículos. */
const conDatosDeBlog = (html: string, posts: unknown[]) =>
  html.replace(
    "</body>",
    () => `  <script type="application/json" id="datos-blog">${JSON.stringify(posts).replace(/</g, "\\u003c")}</script>\n  </body>`,
  );

interface Pagina {
  tags: string[];
  /** Datos estructurados de la página (sustituyen a los de la portada). */
  ld?: unknown;
  /** Contenido para lectores sin JavaScript (sustituye al de la portada). */
  contenido: string;
  /** Las ciudades llevan su propia ubicación en las etiquetas geo. */
  geo?: string[];
  /** La primera pantalla de la página (sustituye a la de la portada). */
  arranque?: Arranque;
}

function render(shell: string, { tags, ld, contenido, geo = [], arranque }: Pagina) {
  const head = [
    ...tags,
    ...geo,
    ...(ld ? [`<script type="application/ld+json" id="ld-pagina">${ldTexto(ld)}</script>`] : []),
  ];
  const html = shell
    .replace(SOCIAL_AND_TITLE_TAGS, "")
    .replace(PORTADA_LOCAL_TAGS, "")
    .replace("</head>", `    ${head.join("\n    ")}\n  </head>`);
  return conArranque(conContenido(html, contenido), arranque);
}

function metaTags(title: string, description: string, url: string, image: string, type: "article" | "website" = "article") {
  const safeTitle = escapar(title);
  const safeDescription = escapar(description);
  const safeUrl = escapar(url);
  const safeImage = escapar(image);

  return [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDescription}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${safeUrl}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:locale" content="es_MX" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDescription}" />`,
    `<meta property="og:url" content="${safeUrl}" />`,
    `<meta property="og:image" content="${safeImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDescription}" />`,
    `<meta name="twitter:image" content="${safeImage}" />`,
  ];
}

function cityPage(city: CitySEOData): Pagina {
  const { latitude, longitude } = city.geoCoordinates;
  return {
    tags: metaTags(city.seoTitle, city.seoDescription, `${SITE_URL}/${city.slug}`, NEGOCIO.imagen, "website"),
    geo: [
      `<meta name="geo.placename" content="${escapar(city.name)}" />`,
      `<meta name="geo.position" content="${latitude};${longitude}" />`,
      `<meta name="ICBM" content="${latitude}, ${longitude}" />`,
    ],
    ld: ciudadLd(city),
    contenido: ciudadHtml(city),
  };
}

const TITULO_TERMINOS = "Términos y Condiciones del Servicio | MonsterCo Lavado de Tinacos";
const DESCRIPCION_TERMINOS =
  "Condiciones del servicio de lavado de tinacos y cisternas: cobertura y precios, agenda, cancelaciones, garantía, pagos y aviso de privacidad.";

function terminosPage(): Pagina {
  const url = `${SITE_URL}/terminos`;
  return {
    tags: metaTags(TITULO_TERMINOS, DESCRIPCION_TERMINOS, url, NEGOCIO.imagen, "website"),
    ld: grafo(
      organizacionLd(),
      sitioLd(),
      paginaLd(url, TITULO_TERMINOS, DESCRIPCION_TERMINOS, { breadcrumb: { "@id": `${url}#migas` } }),
      migasLd(url, [
        { nombre: "Inicio", url: `${SITE_URL}/` },
        { nombre: "Términos y condiciones", url },
      ]),
    ),
    contenido: terminosHtml(),
  };
}

/** Markdown del artículo → HTML (con tablas). El HTML crudo dentro del texto se escapa. */
const markdownAHtml = (md: string) => micromark(md, { extensions: [gfm()], htmlExtensions: [gfmHtml()] });

function sendHtml(res: VercelResponse, status: number, html: string, cacheControl: string) {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", cacheControl);
  return res.status(status).send(html);
}

const CACHE_LARGO = "public, s-maxage=3600, stale-while-revalidate=86400";
const CACHE_BLOG = "public, s-maxage=600, stale-while-revalidate=86400";

/** Sirve la app con el SEO de cada ciudad, el blog y cada artículo, y con un 404 real cuando la URL no existe. */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const shell = await loadShell();
  const slug = typeof req.query.slug === "string" ? req.query.slug : undefined;
  const page = typeof req.query.page === "string" ? req.query.page : "";
  const notFoundHtml = render(shell, {
    tags: ["<title>Página no encontrada | MonsterCo</title>", '<meta name="robots" content="noindex" />'],
    contenido: noEncontradaHtml(),
  });

  const citySlug = typeof req.query.city === "string" ? req.query.city : "";
  const city = Object.hasOwn(citiesData, citySlug) ? citiesData[citySlug] : undefined;
  if (city) {
    const arranques = await loadArranques();
    const html = arranques?.ciudades[city.slug];
    const arranque = html ? { ruta: `/${city.slug}`, html, precargas: [arranques!.fondo] } : undefined;
    return sendHtml(res, 200, render(shell, { ...cityPage(city), arranque }), CACHE_LARGO);
  }

  if (page === "terminos") return sendHtml(res, 200, render(shell, terminosPage()), CACHE_LARGO);

  if (page === "blog") {
    const tags = metaTags(TITULO_BLOG, DESCRIPCION_BLOG, `${SITE_URL}/blog`, NEGOCIO.imagen, "website");
    try {
      const [posts, arranques] = await Promise.all([resumenes(), loadArranques()]);
      const arranque = arranqueDeBlog(arranques, posts);
      const html = render(shell, { tags, ld: blogLd(posts), contenido: blogHtml(posts), arranque });
      return sendHtml(res, 200, conDatosDeBlog(html, posts), CACHE_BLOG);
    } catch (error) {
      console.error("Blog render error:", error);
      return sendHtml(res, 200, render(shell, { tags, ld: blogLd([]), contenido: blogHtml([]) }), "no-store");
    }
  }

  if (!slug) return sendHtml(res, 404, notFoundHtml, "no-store");

  try {
    const [post, lista, arranques] = await Promise.all([articulo(slug), resumenes(), loadArranques()]);
    const otros = lista.slice(0, 8);
    if (!post || post.slug !== slug) return sendHtml(res, 404, notFoundHtml, "public, s-maxage=60");

    const url = `${SITE_URL}/blog/${post.slug}`;
    const { publicado, modificado } = fechasArticulo(post);
    const html = render(shell, {
      tags: [
        ...metaTags(`${post.title} | MonsterCo`, post.excerpt, url, urlAbsoluta(post.image)),
        `<meta property="article:published_time" content="${publicado}" />`,
        `<meta property="article:modified_time" content="${modificado}" />`,
      ],
      ld: articuloLd(post),
      contenido: articuloHtml(post, markdownAHtml(post.content), otros),
      arranque: arranqueDeArticulo(arranques, post),
    });
    return sendHtml(res, 200, conDatosDeArticulo(html, post), CACHE_BLOG);
  } catch (error) {
    // Una caída de la base de datos no debe parecerle un 404 a Google.
    // Sin datos de la portada: su canonical apuntaría al inicio en vez de a este artículo.
    console.error("Page render error:", error);
    const url = escapar(`${SITE_URL}/blog/${slug}`);
    return sendHtml(
      res,
      200,
      render(shell, { tags: ["<title>Blog | MonsterCo</title>", `<link rel="canonical" href="${url}" />`], contenido: "" }),
      "no-store",
    );
  }
}
