/**
 * Contenido de cada página en HTML simple, para los lectores que no ejecutan JavaScript
 * (GPTBot, PerplexityBot, ClaudeBot, la primera pasada de Googlebot y Bingbot).
 *
 * Aquí también se arma el "arranque": la primera pantalla que sí ve la gente mientras baja la app.
 *
 * El contenido para lectores va dentro de `<div id="root">` entre las marcas `<!--sin-js-->` y `<!--/sin-js-->`: React lo
 * reemplaza al arrancar, y a quien sí tiene JavaScript nunca se le muestra (ver `ESTILO_SIN_JS`).
 * Sólo lleva lo que la página ya dice; no es texto escondido distinto al que ve la gente.
 * Sólo lo usan el servidor y los plugins de Vite: no lo importes desde el navegador.
 */
import { citiesData, type CitySEOData } from "./cities.js";
import {
  FAQ_PORTADA,
  NEGOCIO,
  PRECIOS,
  QUERETARO,
  fechasArticulo,
  nombreCiudad,
  pesos,
  respuestaDirecta,
  type ArticuloBase,
} from "./seo.js";
import { notaDePrecio } from "./terminos.js";

export const MARCA_INICIO = "<!--sin-js-->";
export const MARCA_FIN = "<!--/sin-js-->";
const BLOQUE = /<!--sin-js-->[\s\S]*?<!--\/sin-js-->/;

const ARRANQUE_INICIO = "<!--arranque-->";
const ARRANQUE_FIN = "<!--/arranque-->";
const BLOQUE_ARRANQUE = /<!--arranque-->[\s\S]*?<!--\/arranque-->/;
const PRECARGAS_ARRANQUE = /\s*<link[^>]*\sdata-arranque[^>]*>/g;

/** En `<head>`: marca que hay JavaScript y oculta el contenido sin JS antes de que se pinte. */
export const ESTILO_SIN_JS =
  '<script>document.documentElement.classList.add("js")</script>' +
  "<style>.js #contenido-sin-js{display:none}#contenido-sin-js{max-width:46rem;margin:0 auto;padding:1rem;font-family:system-ui,sans-serif;line-height:1.6}</style>";

export const escapar = (valor: string) => valor.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Cambia el contenido sin JS de una página ya armada (el de la portada) por otro. */
export const conContenido = (html: string, contenido: string) =>
  html.replace(BLOQUE, () => `${MARCA_INICIO}${contenido}${MARCA_FIN}`);

/**
 * La primera pantalla que se ve mientras baja la app (la dibuja `client/src/arranque.tsx`). Va en un
 * `<template>`: para quien lee el HTML sin ejecutarlo no existe (no hay un segundo título ni texto repetido).
 * El script la pone en `#root` antes del primer dibujo, sólo si la dirección es la suya (`index.html` también
 * se sirve en `/admin`). Los toques en sus enlaces se apuntan para que la medición los cuente al arrancar.
 */
function bloqueArranque(ruta: string, html: string) {
  const script =
    `(function(){var t=document.getElementById("arranque"),r=t.parentNode;` +
    `if((location.pathname.replace(/\\/+$/,"")||"/")===${JSON.stringify(ruta).replace(/</g, "\\u003c")}){` +
    `var n=t.content;try{if(localStorage.getItem("ciudad-sugerida:cerrada")==="1"){var h=n.querySelector("[data-hueco-ciudad]");h&&h.remove()}}catch(e){}` +
    `var p=n.firstElementChild;p.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");a&&(window.__toques=window.__toques||[]).push(a)});` +
    `r.appendChild(n)}t.remove()})()`;
  return `<template id="arranque">${html}</template><script>${script}</script>`;
}

export interface Arranque {
  /** Dirección de la página, sin diagonal final. */
  ruta: string;
  html: string;
  /** `<link rel="preload" … data-arranque>` de lo que se ve en esa primera pantalla. */
  precargas: string[];
}

/** Pone en la página la primera pantalla de `arranque` (o ninguna), en lugar de la que traiga. */
export function conArranque(pagina: string, arranque?: Arranque) {
  const bloque = arranque ? bloqueArranque(arranque.ruta, arranque.html) : "";
  const html = pagina
    .replace(PRECARGAS_ARRANQUE, "")
    .replace(BLOQUE_ARRANQUE, () => `${ARRANQUE_INICIO}${bloque}${ARRANQUE_FIN}`);
  if (!arranque) return html;
  return html.replace("</head>", () => `  ${arranque.precargas.join("\n    ")}\n  </head>`);
}

/** Hueco vacío que deja `vite-plugin-seo.ts` después del contenido sin JavaScript. */
export const SIN_ARRANQUE = `${ARRANQUE_INICIO}${ARRANQUE_FIN}`;

const envolver = (cuerpo: string) =>
  `<div id="contenido-sin-js">${navegacion()}<main>${cuerpo}</main>${pie()}</div>`;

const enlace = (url: string, texto: string) => `<a href="${escapar(url)}">${escapar(texto)}</a>`;

const ciudades = () =>
  [
    { url: "/", nombre: QUERETARO.nombre },
    ...Object.values(citiesData).map((c) => ({ url: `/${c.slug}`, nombre: nombreCiudad(c) })),
  ];

function navegacion() {
  return (
    `<header><p><strong>${enlace("/", NEGOCIO.nombreLargo)}</strong></p><nav aria-label="Principal"><ul>` +
    `<li>${enlace("/", "Inicio")}</li><li>${enlace("/#services", "Servicios")}</li>` +
    `<li>${enlace("/#pricing", "Precios")}</li><li>${enlace("/blog", "Blog")}</li>` +
    `<li>${enlace("/#contact", "Contacto")}</li></ul></nav></header>`
  );
}

function pie() {
  const lista = ciudades()
    .map((c) => `<li>${enlace(c.url, `Lavado de tinacos en ${c.nombre}`)}</li>`)
    .join("");
  return (
    `<footer><h2>Ciudades donde damos servicio</h2><ul>${lista}</ul>` +
    `<p>Teléfono y WhatsApp: ${enlace(`tel:${NEGOCIO.telefono}`, NEGOCIO.telefonoVisible)} · ` +
    `${enlace(NEGOCIO.whatsapp, "Escribir por WhatsApp")} · ${escapar(NEGOCIO.email)}</p>` +
    `<p>${enlace("/terminos", "Términos y condiciones")} · ${enlace("/terminos#privacidad", "Aviso de privacidad")}</p></footer>`
  );
}

function tablaPrecios(lugar: string, slug: string) {
  const filas = PRECIOS.map(
    (p) =>
      `<tr><td>${escapar(p.nombre)}</td><td>${escapar(pesos(p.precio))}</td><td>${escapar(p.detalle)}</td></tr>`,
  ).join("");
  return (
    `<h2>Precios de lavado de tinacos y cisternas en ${escapar(lugar)}</h2>` +
    `<table><thead><tr><th>Servicio</th><th>Precio</th><th>Qué incluye</th></tr></thead><tbody>${filas}</tbody></table>` +
    `<p>${escapar(notaDePrecio(slug))} Sin anticipo: pagas al terminar, en efectivo o transferencia.</p>`
  );
}

const preguntas = (lista: { question: string; answer: string }[], titulo: string) =>
  lista.length
    ? `<h2>${escapar(titulo)}</h2>` +
      lista.map((p) => `<h3>${escapar(p.question)}</h3><p>${escapar(p.answer)}</p>`).join("")
    : "";

const contratar = (lugar: string) =>
  `<h2>Cómo contratar en ${escapar(lugar)}</h2>` +
  `<p>Escríbenos por ${enlace(NEGOCIO.whatsapp, "WhatsApp")} o llama al ${enlace(`tel:${NEGOCIO.telefono}`, NEGOCIO.telefonoVisible)}, ` +
  `${escapar(NEGOCIO.horario)}. Te confirmamos el total antes de agendar.</p>`;

/** Portada (Querétaro): el mismo encabezado y textos que se ven en la página. */
export function portadaHtml() {
  const lugar = QUERETARO.nombre;
  return envolver(
    `<h1>Lavado de Tinacos y Cisternas en Querétaro</h1>` +
      `<p>Servicio profesional de limpieza y desinfección de tinacos y cisternas. Rápido, garantizado y con los mejores precios en todo Querétaro.</p>` +
      `<p>${escapar(respuestaDirecta(lugar, QUERETARO.slug))}</p>` +
      `<section id="services"><h2>Nuestros servicios</h2>` +
      `<h3>Lavado de tinacos en Querétaro</h3><p>Servicio profesional de limpieza y desinfección de tinacos. Eliminamos sedimentos, bacterias, algas y garantizamos agua cristalina para tu familia. Duración: 1 a 2 horas.</p>` +
      `<h3>Lavado de cisternas en Querétaro</h3><p>Limpieza profesional de cisternas con equipo especializado para espacios confinados. Servicio completo con extracción de lodos y desinfección. Duración: 2 a 3 horas.</p></section>` +
      `<section id="zones"><h2>Zonas de servicio en Querétaro</h2><p>${escapar(QUERETARO.zonas.join(", "))}.</p></section>` +
      `<section id="pricing">${tablaPrecios(lugar, QUERETARO.slug)}</section>` +
      preguntas(FAQ_PORTADA, "Preguntas frecuentes") +
      `<section id="contact">${contratar(lugar)}</section>` +
      `<p>${enlace("/blog", "Lee nuestras guías sobre tinacos, cisternas y calidad del agua")}</p>`,
  );
}

export function ciudadHtml(city: CitySEOData) {
  const lugar = nombreCiudad(city);
  return envolver(
    `<nav aria-label="Ruta">${enlace("/", "Inicio")} › Lavado de tinacos en ${escapar(lugar)}</nav>` +
      `<h1>${escapar(`${city.heroHeading} ${city.heroHighlight}`)}</h1>` +
      `<p>${escapar(city.heroSubtitle)}</p>` +
      `<p>${escapar(respuestaDirecta(lugar, city.slug))}</p>` +
      tablaPrecios(lugar, city.slug) +
      `<h2>${escapar(city.localWaterProblemTitle)}</h2><p>${escapar(city.localWaterProblemDesc)}</p>` +
      `<h2>Zonas y colonias que cubrimos en ${escapar(lugar)}</h2><ul>${city.zones.map((z) => `<li>${escapar(z)}</li>`).join("")}</ul>` +
      preguntas(city.faqs, `Preguntas frecuentes en ${lugar}`) +
      contratar(lugar),
  );
}

type Resumen = Pick<ArticuloBase, "slug" | "title" | "excerpt" | "date">;

export function blogHtml(posts: Resumen[]) {
  const lista = posts
    .map(
      (p) =>
        `<li><h2>${enlace(`/blog/${p.slug}`, p.title)}</h2><p>${escapar(p.excerpt)}</p><p><small>${escapar(p.date)}</small></p></li>`,
    )
    .join("");
  return envolver(
    `<nav aria-label="Ruta">${enlace("/", "Inicio")} › Blog</nav>` +
      `<h1>Blog de MonsterCo: consejos para tinacos y cisternas</h1>` +
      `<p>Guías prácticas para tu tinaco, cisterna y bomba: agua turbia, lodo, sarro, mal olor, precios y cada cuánto lavar.</p>` +
      `<ul>${lista}</ul>`,
  );
}

/** Artículo completo; `contenidoHtml` ya viene convertido de markdown en el servidor. */
export function articuloHtml(post: ArticuloBase, contenidoHtml: string, otros: Resumen[]) {
  const { publicado } = fechasArticulo(post);
  const relacionados = otros
    .filter((p) => p.slug !== post.slug)
    .slice(0, 6)
    .map((p) => `<li>${enlace(`/blog/${p.slug}`, p.title)}</li>`)
    .join("");
  return envolver(
    `<nav aria-label="Ruta">${enlace("/", "Inicio")} › ${enlace("/blog", "Blog")} › ${escapar(post.category)}</nav>` +
      `<article><h1>${escapar(post.title)}</h1><p>${escapar(post.excerpt)}</p>` +
      `<p><small>Por el equipo técnico de MonsterCo · <time datetime="${publicado}">${escapar(post.date)}</time></small></p>` +
      `${contenidoHtml}</article>` +
      `<aside><h2>¿Prefieres que lo hagamos nosotros?</h2><p>${escapar(respuestaDirecta(QUERETARO.nombre, QUERETARO.slug))} ` +
      `También damos servicio en otras 12 ciudades de México.</p>` +
      (relacionados ? `<h2>Más guías</h2><ul>${relacionados}</ul>` : "") +
      `</aside>`,
  );
}

export function terminosHtml() {
  return envolver(
    `<nav aria-label="Ruta">${enlace("/", "Inicio")} › Términos y condiciones</nav>` +
      `<h1>Términos y condiciones del servicio</h1>` +
      `<p>Condiciones del servicio de lavado de tinacos y cisternas de MonsterCo: cobertura y precios, agenda, cancelaciones, garantía, pagos y aviso de privacidad.</p>` +
      `<p>${escapar(notaDePrecio())} El pago se hace al terminar, en efectivo o transferencia al técnico que te atendió.</p>`,
  );
}

export function noEncontradaHtml() {
  return envolver(
    `<h1>Página no encontrada</h1><p>Esta dirección no existe. ${enlace("/", "Volver al inicio")} o ${enlace("/blog", "ver el blog")}.</p>`,
  );
}

