/**
 * Datos del negocio y datos estructurados (schema.org) de lavadotinacos.com.
 *
 * Una sola fuente para el servidor (`api/page.ts`, `api/llms.ts`, `api/sitemap.ts`), el navegador
 * (`useSeo`) y el HTML de la portada (lo inyecta `vite-plugin-seo.ts` al construir el sitio).
 * Los precios deben ser los mismos que se ven en `Pricing.tsx` y `CityPage.tsx`.
 * Nada de calificaciones ni reseñas aquí: Google castiga el marcado de reseñas propias.
 */
import type { CitySEOData } from "./cities.js";
import { PUNTO_CERO, RADIO_KM } from "./terminos.js";

export const SITE_URL = "https://lavadotinacos.com";

/** Fecha del último cambio de fondo en la portada y las páginas de ciudad (para el sitemap). */
export const CONTENIDO_ACTUALIZADO = "2026-11-29";

export const NEGOCIO = {
  nombre: "MonsterCo",
  nombreLargo: "MonsterCo Lavado de Tinacos y Cisternas",
  telefono: "+524425016667",
  telefonoVisible: "442 501 6667",
  whatsapp: "https://wa.me/5214425016667",
  email: "lavadodetinacosqueretaro@gmail.com",
  logo: `${SITE_URL}/favicon.png`,
  imagen: `${SITE_URL}/opengraph.jpg`,
  horario: "lunes a sábado de 8:00 a 18:00",
} as const;

export interface Precio {
  id: "tinaco" | "cisterna" | "duo";
  nombre: string;
  precio: number;
  detalle: string;
  /** Sólo si el sitio la publica (Services.tsx). */
  duracion?: string;
}

export const PRECIOS: Precio[] = [
  {
    id: "tinaco",
    nombre: "Lavado de tinaco",
    precio: 1050,
    detalle: "Tinaco residencial de hasta 1,100 litros: tallado a presión, desinfección y revisión de flotador y válvula.",
    duracion: "1 a 2 horas",
  },
  {
    id: "cisterna",
    nombre: "Lavado de cisterna",
    precio: 1350,
    detalle: "Cisterna o aljibe residencial de hasta 5,000 litros: extracción de lodos, lavado a presión y desinfección.",
    duracion: "2 a 3 horas",
  },
  {
    id: "duo",
    nombre: "Paquete Dúo: tinaco + cisterna",
    precio: 2200,
    detalle: "Tinaco de hasta 1,100 litros más cisterna de hasta 5,000 litros; ahorras $200 contra contratarlos por separado.",
  },
];

export const pesos = (n: number) => `$${n.toLocaleString("en-US")} MXN`;

/** Preguntas frecuentes de la portada (se ven en `FAQ.tsx` y van en su FAQPage). */
export const FAQ_PORTADA = [
  {
    question: "¿Con qué frecuencia debo lavar mi tinaco?",
    answer:
      "Se recomienda lavar y desinfectar tu tinaco cada 6 meses para garantizar la calidad del agua. En zonas con mucho polvo o sedimentos, puede ser necesario hacerlo cada 3-4 meses.",
  },
  {
    question: "¿Cuánto tiempo tarda el lavado de un tinaco?",
    answer:
      "El servicio de lavado de tinaco generalmente toma entre 1 a 2 horas, dependiendo del tamaño y nivel de suciedad. Incluye vaciado, limpieza profunda, desinfección y llenado.",
  },
  {
    question: "¿Qué productos utilizan para la desinfección?",
    answer:
      "Utilizamos productos biodegradables aprobados por la COFEPRIS y cloro en concentraciones seguras. Todos nuestros productos están certificados para uso en sistemas de agua potable.",
  },
  {
    question: "¿Atienden en toda la zona de Querétaro?",
    answer:
      "Sí, damos servicio en toda la zona metropolitana de Querétaro, incluyendo Juriquilla, El Refugio, Corregidora, El Marqués y zonas aledañas.",
  },
  {
    question: "¿Necesito estar presente durante el servicio?",
    answer:
      "Es recomendable que alguien esté presente para dar acceso al tinaco o cisterna, y para verificar el trabajo realizado. El proceso es rápido y te mostraremos el antes y después.",
  },
  {
    question: "¿Qué diferencia hay entre lavar un tinaco y una cisterna?",
    answer:
      "El tinaco está ubicado en altura (generalmente en azotea) y suele ser más pequeño. La cisterna está bajo tierra y es más grande. Ambos requieren limpieza profesional, pero la cisterna necesita equipo especializado para espacios confinados.",
  },
  {
    question: "¿Ofrecen garantía en el servicio?",
    answer:
      "Sí, garantizamos nuestro trabajo. Si detectas algún problema después del servicio, lo revisamos sin costo adicional. También te damos recomendaciones para mantener el agua limpia por más tiempo.",
  },
  {
    question: "¿Cómo puedo agendar una cita?",
    answer:
      "Puedes contactarnos directamente por WhatsApp al 442-501-6667. Te responderemos rápidamente para agendar tu cita en el día y horario que mejor te convenga.",
  },
];

/** Querétaro es la portada: sus datos no viven en `citiesData`. */
export const QUERETARO = {
  slug: "queretaro",
  nombre: "Querétaro",
  estado: "Querétaro",
  geo: { latitude: 20.5888, longitude: -100.3899 },
  zonas: [
    "Centro Histórico",
    "Juriquilla",
    "El Refugio",
    "Zibatá",
    "Milenio III",
    "Candiles",
    "El Pueblito",
    "Jurica",
    "Álamos",
    "Jardines de la Hacienda",
    "Cimatario",
    "San José el Alto",
    "Corregidora",
    "El Marqués",
  ],
};

/** Nombre corto de la ciudad ("Ciudad de México", "Guadalajara y Zapopan"). */
export const nombreCiudad = (city: CitySEOData) => PUNTO_CERO[city.slug]?.ciudad ?? city.name;

/**
 * Párrafo de respuesta directa: qué hacemos, cuánto cuesta, dónde y cómo contratar.
 * Es el texto que un buscador o una IA puede citar tal cual.
 */
export function respuestaDirecta(lugar: string, slug: string) {
  const [tinaco, cisterna, duo] = PRECIOS;
  const punto = PUNTO_CERO[slug]?.punto;
  return (
    `MonsterCo lava y desinfecta tinacos y cisternas a domicilio en ${lugar}. ` +
    `El lavado de un tinaco de hasta 1,100 litros cuesta ${pesos(tinaco.precio)}, ` +
    `el de una cisterna de hasta 5,000 litros ${pesos(cisterna.precio)} ` +
    `y el paquete de tinaco más cisterna ${pesos(duo.precio)}. ` +
    `Son precios fijos para casa habitación a menos de ${RADIO_KM} km del centro${punto ? `, medidos desde el punto cero: ${punto}` : ""}; ` +
    `sin anticipo: pagas al terminar, cuando compruebas el resultado. ` +
    `Para contratar escribe por WhatsApp o llama al ${NEGOCIO.telefonoVisible}, ${NEGOCIO.horario}.`
  );
}

// ---------------------------------------------------------------------------------------------
// Datos estructurados
// ---------------------------------------------------------------------------------------------

type Ld = Record<string, unknown>;

export const ORG_ID = `${SITE_URL}/#organizacion`;
export const WEBSITE_ID = `${SITE_URL}/#sitio`;

const SERVICIOS = ["Lavado de tinacos", "Lavado de cisternas", "Lavado de aljibes", "Desinfección de depósitos de agua potable"];

export const grafo = (...nodos: Ld[]) => ({ "@context": "https://schema.org", "@graph": nodos });

/** Texto listo para meter en `<script type="application/ld+json">` sin que pueda cerrar la etiqueta. */
export const ldTexto = (datos: unknown) => JSON.stringify(datos).replace(/</g, "\\u003c");

export function organizacionLd(): Ld {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: NEGOCIO.nombre,
    alternateName: [NEGOCIO.nombreLargo, "Lavado de Tinacos Querétaro"],
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: NEGOCIO.logo, width: 550, height: 400 },
    image: NEGOCIO.imagen,
    description:
      "Empresa mexicana de lavado y desinfección de tinacos, cisternas y aljibes a domicilio, con precios fijos y pago al terminar, en Querétaro y 12 ciudades de México.",
    telephone: NEGOCIO.telefono,
    email: NEGOCIO.email,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: NEGOCIO.telefono,
      contactType: "customer service",
      areaServed: "MX",
      availableLanguage: "es",
    },
    areaServed: { "@type": "Country", name: "México" },
    knowsAbout: [...SERVICIOS, "Calidad del agua en casa", "Mantenimiento de tinacos y cisternas"],
  };
}

export function sitioLd(): Ld {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: NEGOCIO.nombre,
    alternateName: NEGOCIO.nombreLargo,
    inLanguage: "es-MX",
    publisher: { "@id": ORG_ID },
  };
}

export function paginaLd(url: string, nombre: string, descripcion: string, extra: Ld = {}): Ld {
  return {
    "@type": "WebPage",
    "@id": `${url}#pagina`,
    url,
    name: nombre,
    description: descripcion,
    inLanguage: "es-MX",
    isPartOf: { "@id": WEBSITE_ID },
    ...extra,
  };
}

/** Migas de pan: Inicio › … › página actual. */
export function migasLd(url: string, pasos: { nombre: string; url: string }[]): Ld {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#migas`,
    itemListElement: pasos.map((paso, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: paso.nombre,
      item: paso.url,
    })),
  };
}

export function preguntasLd(url: string, preguntas: { question: string; answer: string }[]): Ld {
  return {
    "@type": "FAQPage",
    "@id": `${url}#preguntas`,
    mainEntity: preguntas.map((p) => ({
      "@type": "Question",
      name: p.question,
      acceptedAnswer: { "@type": "Answer", text: p.answer },
    })),
  };
}

interface Zona {
  id: string;
  url: string;
  ciudad: string;
  estado: string;
  geo: { latitude: number; longitude: number };
  zonas: string[];
  descripcion: string;
}

/** Negocio local de una ciudad con su área de servicio, y el servicio con sus precios reales. */
function negocioYServicio(z: Zona): Ld[] {
  const negocioId = `${z.url}#negocio`;
  const servicioId = `${z.url}#servicio`;
  const areaServed = [
    { "@type": "City", name: z.ciudad },
    ...z.zonas.map((zona) => ({ "@type": "Place", name: zona })),
  ];

  return [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": negocioId,
      name: `MonsterCo - Lavado de Tinacos y Cisternas en ${z.ciudad}`,
      description: z.descripcion,
      url: z.url,
      image: NEGOCIO.imagen,
      logo: NEGOCIO.logo,
      telephone: NEGOCIO.telefono,
      email: NEGOCIO.email,
      priceRange: "$1,050 - $2,200 MXN",
      currenciesAccepted: "MXN",
      paymentAccepted: "Efectivo, transferencia",
      parentOrganization: { "@id": ORG_ID },
      address: {
        "@type": "PostalAddress",
        addressLocality: z.ciudad,
        addressRegion: z.estado,
        addressCountry: "MX",
      },
      geo: { "@type": "GeoCoordinates", latitude: z.geo.latitude, longitude: z.geo.longitude },
      areaServed,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
      makesOffer: PRECIOS.map((p) => ({ "@id": `${z.url}#oferta-${p.id}` })),
    },
    {
      "@type": "Service",
      "@id": servicioId,
      name: `Lavado y desinfección de tinacos y cisternas en ${z.ciudad}`,
      serviceType: "Lavado y desinfección de tinacos y cisternas",
      description: respuestaDirecta(z.ciudad, z.id),
      url: z.url,
      provider: { "@id": negocioId },
      brand: { "@id": ORG_ID },
      areaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Precios de lavado de tinacos y cisternas en ${z.ciudad}`,
        itemListElement: PRECIOS.map((p) => ({
          "@type": "Offer",
          "@id": `${z.url}#oferta-${p.id}`,
          name: p.nombre,
          description: p.detalle,
          price: p.precio,
          priceCurrency: "MXN",
          availability: "https://schema.org/InStock",
          url: z.url,
          seller: { "@id": negocioId },
          itemOffered: { "@type": "Service", name: `${p.nombre} en ${z.ciudad}`, description: p.detalle },
        })),
      },
    },
  ];
}

export const TITULO_PORTADA = "Lavado de Tinacos y Cisternas en Querétaro y México | MonsterCo";
export const DESCRIPCION_PORTADA =
  "Lavado y desinfección profesional de tinacos y cisternas con hidrolavadora. Precios fijos, cero anticipos y pago contra entrega en Querétaro y 12 ciudades de México.";

/** Todo el marcado de la portada (Querétaro): organización, sitio, negocio, servicio y preguntas. */
export function portadaLd() {
  const url = `${SITE_URL}/`;
  return grafo(
    organizacionLd(),
    sitioLd(),
    paginaLd(url, TITULO_PORTADA, DESCRIPCION_PORTADA, {
      about: { "@id": `${url}#negocio` },
      primaryImageOfPage: NEGOCIO.imagen,
    }),
    ...negocioYServicio({
      id: QUERETARO.slug,
      url,
      ciudad: QUERETARO.nombre,
      estado: QUERETARO.estado,
      geo: QUERETARO.geo,
      zonas: QUERETARO.zonas,
      descripcion: "Servicio profesional de lavado y desinfección de tinacos y cisternas en Querétaro y su zona metropolitana.",
    }),
    preguntasLd(url, FAQ_PORTADA),
  );
}

/** Marcado de una página de ciudad, igual en el servidor y en el navegador. */
export function ciudadLd(city: CitySEOData) {
  const url = `${SITE_URL}/${city.slug}`;
  const ciudad = nombreCiudad(city);
  return grafo(
    organizacionLd(),
    sitioLd(),
    paginaLd(url, city.seoTitle, city.seoDescription, {
      about: { "@id": `${url}#negocio` },
      breadcrumb: { "@id": `${url}#migas` },
    }),
    migasLd(url, [
      { nombre: "Inicio", url: `${SITE_URL}/` },
      { nombre: `Lavado de tinacos en ${ciudad}`, url },
    ]),
    ...negocioYServicio({
      id: city.slug,
      url,
      ciudad,
      estado: city.state,
      geo: city.geoCoordinates,
      zonas: city.zones,
      descripcion: city.seoDescription,
    }),
    ...(city.faqs.length ? [preguntasLd(url, city.faqs)] : []),
  );
}

// ---------------------------------------------------------------------------------------------
// Blog
// ---------------------------------------------------------------------------------------------

export interface ArticuloBase {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  createdAt: Date | string;
}

export const urlAbsoluta = (valor: string) => (/^https?:\/\//.test(valor) ? valor : `${SITE_URL}${valor}`);

const MESES: Record<string, string> = {
  ene: "01", jan: "01", feb: "02", mar: "03", abr: "04", apr: "04", may: "05", jun: "06",
  jul: "07", ago: "08", aug: "08", sep: "09", set: "09", oct: "10", nov: "11", dic: "12", dec: "12",
};

/** "18 Nov 2026", "24 Ene 2026", "15 mar 2026" → "2026-11-18". Si no se entiende, usa la fecha de alta. */
export function fechaIso(fecha: string, respaldo: Date | string): string {
  const m = fecha.match(/(\d{1,2})\s+([a-záéíóú]{3})[a-záéíóú.]*\s+(\d{4})/i);
  const mes = m && MESES[m[2].toLowerCase()];
  if (m && mes) return `${m[3]}-${mes}-${m[1].padStart(2, "0")}`;
  return new Date(respaldo).toISOString().slice(0, 10);
}

/**
 * Fecha de publicación y de última modificación (la del alta en la base, si cae en un día posterior).
 * Con hora y zona horaria de México (UTC-6, sin horario de verano desde 2022): Google las pide completas.
 */
export function fechasArticulo(post: Pick<ArticuloBase, "date" | "createdAt">) {
  const dia = fechaIso(post.date, post.createdAt);
  const publicado = `${dia}T09:00:00-06:00`;
  const alta = new Date(post.createdAt).toISOString();
  return { publicado, modificado: alta.slice(0, 10) > dia ? alta : publicado };
}

/** Quita el formato markdown de una línea (negritas, enlaces, código). */
export const textoPlano = (md: string) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]+/g, "")
    .replace(/^\s*(?:[-+]|\d+\.)\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Preguntas de la sección "## Preguntas frecuentes" de un artículo: cada "### ¿…?" con su respuesta.
 * Es el formato que pide `docs/guia-articulos-ia.md`.
 */
export function preguntasDelArticulo(md: string) {
  const lineas = md.split(/\r?\n/);
  const inicio = lineas.findIndex((l) => /^##\s+.*(preguntas\s+frecuentes|faq)/i.test(l));
  if (inicio < 0) return [];

  const preguntas: { question: string; answer: string }[] = [];
  let pregunta = "";
  let respuesta: string[] = [];
  const guardar = () => {
    const texto = textoPlano(respuesta.join("\n"));
    if (pregunta && texto) preguntas.push({ question: pregunta, answer: texto });
  };

  for (const linea of lineas.slice(inicio + 1)) {
    if (/^#{1,2}\s/.test(linea)) break;
    const titulo = linea.match(/^#{3,4}\s+(.+)$/) ?? linea.match(/^\*\*(¿[^*]+\?)\*\*\s*$/);
    if (titulo) {
      guardar();
      pregunta = textoPlano(titulo[1]);
      respuesta = [];
    } else if (pregunta) {
      respuesta.push(linea);
    }
  }
  guardar();
  return preguntas;
}

const palabras = (md: string) => textoPlano(md).split(" ").filter(Boolean).length;

/** BlogPosting completo + migas (+ FAQPage si el artículo trae preguntas frecuentes). */
export function articuloLd(post: ArticuloBase) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const { publicado, modificado } = fechasArticulo(post);
  const preguntas = preguntasDelArticulo(post.content);

  return grafo(
    organizacionLd(),
    sitioLd(),
    paginaLd(url, post.title, post.excerpt, {
      breadcrumb: { "@id": `${url}#migas` },
      primaryImageOfPage: urlAbsoluta(post.image),
    }),
    migasLd(url, [
      { nombre: "Inicio", url: `${SITE_URL}/` },
      { nombre: "Blog", url: `${SITE_URL}/blog` },
      { nombre: post.title, url },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${url}#articulo`,
      mainEntityOfPage: { "@id": `${url}#pagina` },
      url,
      headline: post.title.slice(0, 110),
      description: post.excerpt,
      image: [urlAbsoluta(post.image)],
      datePublished: publicado,
      dateModified: modificado,
      inLanguage: "es-MX",
      articleSection: post.category,
      wordCount: palabras(post.content),
      author: {
        "@type": "Organization",
        "@id": ORG_ID,
        name: NEGOCIO.nombre,
        url: `${SITE_URL}/`,
      },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": `${SITE_URL}/blog#blog` },
    },
    ...(preguntas.length ? [preguntasLd(url, preguntas)] : []),
  );
}

export const TITULO_BLOG = "Blog: consejos para tinacos y cisternas | MonsterCo";
export const DESCRIPCION_BLOG =
  "Guías prácticas para tu tinaco, cisterna y bomba: agua turbia, lodo, sarro, mal olor, precios y cada cuánto lavar.";

/** Portada del blog: colección con la lista de artículos y sus migas. */
export function blogLd(posts: Pick<ArticuloBase, "slug" | "title">[]) {
  const url = `${SITE_URL}/blog`;
  return grafo(
    organizacionLd(),
    sitioLd(),
    {
      "@type": ["CollectionPage", "Blog"],
      "@id": `${url}#blog`,
      url,
      name: TITULO_BLOG,
      description: DESCRIPCION_BLOG,
      inLanguage: "es-MX",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORG_ID },
      breadcrumb: { "@id": `${url}#migas` },
      ...(posts.length ? { mainEntity: { "@id": `${url}#articulos` } } : {}),
    },
    migasLd(url, [
      { nombre: "Inicio", url: `${SITE_URL}/` },
      { nombre: "Blog", url },
    ]),
    ...(posts.length
      ? [
          {
            "@type": "ItemList",
            "@id": `${url}#articulos`,
            numberOfItems: posts.length,
            itemListElement: posts.map((post, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}/blog/${post.slug}`,
              name: post.title,
            })),
          },
        ]
      : []),
  );
}
