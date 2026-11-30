import type { VercelRequest, VercelResponse } from "@vercel/node";
import { desc } from "drizzle-orm";
import { db } from "./_lib/db.js";
import { blogPosts } from "../shared/schema.js";
import { citiesData } from "../shared/cities.js";
import { CONTENIDO_ACTUALIZADO, SITE_URL, fechasArticulo } from "../shared/seo.js";

const entrada = (loc: string, lastmod: string, changefreq: string, priority: string) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

/** Portada, blog, las 12 ciudades, términos y todos los artículos, cada uno con su última modificación. */
export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const posts = await db
      .select({ slug: blogPosts.slug, date: blogPosts.date, createdAt: blogPosts.createdAt })
      .from(blogPosts)
      .orderBy(desc(blogPosts.createdAt));

    const articulos = posts.map((post) => ({ slug: post.slug, lastmod: fechasArticulo(post).modificado }));
    const ultimoArticulo = articulos.reduce((max, a) => (a.lastmod > max ? a.lastmod : max), CONTENIDO_ACTUALIZADO);

    const urls = [
      entrada(`${SITE_URL}/`, CONTENIDO_ACTUALIZADO, "weekly", "1.0"),
      entrada(`${SITE_URL}/blog`, ultimoArticulo, "daily", "0.8"),
      ...Object.keys(citiesData).map((city) => entrada(`${SITE_URL}/${city}`, CONTENIDO_ACTUALIZADO, "weekly", "0.9")),
      ...articulos.map((a) => entrada(`${SITE_URL}/blog/${a.slug}`, a.lastmod, "monthly", "0.7")),
      entrada(`${SITE_URL}/terminos`, CONTENIDO_ACTUALIZADO, "yearly", "0.2"),
    ];

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    );
  } catch (error) {
    console.error("Sitemap generation error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
