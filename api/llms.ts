import type { VercelRequest, VercelResponse } from "@vercel/node";
import { desc } from "drizzle-orm";
import { db } from "./_lib/db.js";
import { blogPosts } from "../shared/schema.js";
import { citiesData } from "../shared/cities.js";
import { PUNTO_CERO, RADIO_KM } from "../shared/terminos.js";
import { FAQ_PORTADA, NEGOCIO, PRECIOS, QUERETARO, SITE_URL, nombreCiudad, pesos } from "../shared/seo.js";

/**
 * /llms.txt y /llms-full.txt (formato de llmstxt.org): qué es MonsterCo, precios, ciudades y enlaces,
 * en markdown para que ChatGPT, Perplexity, Claude o Gemini lo lean sin ejecutar la página.
 * /llms-full.txt agrega el texto completo de cada artículo del blog.
 */
function resumen() {
  const precios = PRECIOS.map(
    (p) => `- **${p.nombre}: ${pesos(p.precio)}.** ${p.detalle}${p.duracion ? ` Duración: ${p.duracion}.` : ""}`,
  ).join("\n");

  const ciudades = [
    `- [Querétaro (portada)](${SITE_URL}/): zona metropolitana de Querétaro, Corregidora y El Marqués. Punto cero: ${PUNTO_CERO.queretaro.punto}.`,
    ...Object.values(citiesData).map(
      (c) =>
        `- [${nombreCiudad(c)}](${SITE_URL}/${c.slug}): ${c.zones.slice(0, 4).join("; ")}. Punto cero: ${PUNTO_CERO[c.slug]?.punto ?? "centro de la ciudad"}.`,
    ),
  ].join("\n");

  const preguntas = FAQ_PORTADA.map((p) => `### ${p.question}\n\n${p.answer}`).join("\n\n");

  return `# MonsterCo: lavado de tinacos y cisternas

> MonsterCo es una empresa mexicana que lava y desinfecta tinacos, cisternas y aljibes a domicilio en ${QUERETARO.nombre} y otras 12 ciudades de México. Precios fijos para casa habitación (tinaco ${pesos(PRECIOS[0].precio)}, cisterna ${pesos(PRECIOS[1].precio)}, ambos ${pesos(PRECIOS[2].precio)}), sin anticipo y con pago al terminar. Se contrata por WhatsApp o al teléfono ${NEGOCIO.telefonoVisible}.

Sitio: ${SITE_URL}/ · Teléfono: ${NEGOCIO.telefono} · WhatsApp: ${NEGOCIO.whatsapp} · Correo: ${NEGOCIO.email} · Horario: ${NEGOCIO.horario}.

## Servicios y precios

Precios en pesos mexicanos, iguales en todas las ciudades, para casa habitación a menos de ${RADIO_KM} km del punto cero (el centro) de cada ciudad. Fuera de ese radio, o si no es casa habitación, el total se cotiza antes de agendar. El pago es al terminar, en efectivo o transferencia.

${precios}

Cada servicio incluye vaciado del remanente con lodos, tallado y lavado a presión de paredes y fondo, desinfección con productos aptos para agua potable y revisión de flotador, válvula o bomba. La recomendación es lavar tinaco y cisterna cada 6 meses (criterio de la COFEPRIS).

## Cómo contratar

1. Escribe por WhatsApp (${NEGOCIO.whatsapp}) o llama al ${NEGOCIO.telefonoVisible} con tu colonia y el tamaño de tu tinaco o cisterna.
2. Te confirmamos el precio total y el día de la visita.
3. El técnico hace el servicio y pagas al terminar.

## Ciudades con servicio

${ciudades}

## Preguntas frecuentes

${preguntas}

## Páginas clave

- [Inicio y precios](${SITE_URL}/)
- [Blog con guías sobre tinacos, cisternas y calidad del agua](${SITE_URL}/blog)
- [Términos y condiciones (cobertura, garantía, pagos)](${SITE_URL}/terminos)
- [Mapa del sitio](${SITE_URL}/sitemap.xml)
`;
}

type Articulo = { slug: string; title: string; excerpt: string; content: string; date: string };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const completo = req.query.full === "1";
  let posts: Articulo[] = [];
  try {
    posts = await db
      .select({
        slug: blogPosts.slug,
        title: blogPosts.title,
        excerpt: blogPosts.excerpt,
        content: blogPosts.content,
        date: blogPosts.date,
      })
      .from(blogPosts)
      .orderBy(desc(blogPosts.createdAt));
  } catch (error) {
    // Sin la base de datos se entrega igual lo esencial del negocio.
    console.error("llms.txt sin artículos:", error);
  }

  const guias = posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`).join("\n");
  let texto = resumen() + (guias ? `\n## Guías del blog\n\n${guias}\n` : "");

  if (completo) {
    texto += posts
      .map((p) => `\n---\n\n# ${p.title}\n\nURL: ${SITE_URL}/blog/${p.slug} · Publicado: ${p.date}\n\n> ${p.excerpt}\n\n${p.content.trim()}\n`)
      .join("");
  } else {
    texto += `\n## Opcional\n\n- [Texto completo de todas las guías](${SITE_URL}/llms-full.txt)\n`;
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", posts.length ? "public, s-maxage=3600, stale-while-revalidate=86400" : "no-store");
  res.status(200).send(texto);
}
