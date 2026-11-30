/**
 * Avisa a IndexNow (Bing, Yandex, Seznam, Naver) de páginas nuevas, cambiadas o borradas.
 * Misma llave que `script/indexnow.ps1`; el archivo de la llave vive en `client/public/<llave>.txt`.
 * Nunca lanza error: si IndexNow falla, sólo queda en el registro y el artículo se guarda igual.
 */
import { SITE_URL } from "./seo.js";

export const INDEXNOW_LLAVE = "40ea6de82acaf38b671e5123ac10185e";
const HOST = new URL(SITE_URL).host;

/** Sólo en el sitio publicado: una vista previa o el entorno local no deben avisar por URLs de producción. */
function enProduccion() {
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === "production";
  return process.env.NODE_ENV === "production";
}

/** Direcciones a avisar cuando cambia un artículo: el artículo (y su slug viejo si cambió) y la portada del blog. */
export const urlsDeArticulo = (...slugs: (string | undefined | null)[]) => [
  ...Array.from(new Set(slugs.filter((s): s is string => !!s))).map((s) => `${SITE_URL}/blog/${s}`),
  `${SITE_URL}/blog`,
];

export async function avisarIndexNow(urls: string[]): Promise<void> {
  if (!urls.length || !enProduccion()) return;
  try {
    const respuesta = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_LLAVE,
        keyLocation: `${SITE_URL}/${INDEXNOW_LLAVE}.txt`,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!respuesta.ok) console.warn(`IndexNow respondió ${respuesta.status} para ${urls.join(", ")}`);
  } catch (error) {
    console.warn("IndexNow no respondió:", error instanceof Error ? error.message : error);
  }
}
