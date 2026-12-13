import type { Plugin } from "vite";
import { portadaLd, ldTexto } from "./shared/seo";
import { ESTILO_SIN_JS, MARCA_FIN, MARCA_INICIO, SIN_ARRANQUE, portadaHtml } from "./shared/seo-html";

/**
 * Mete en `index.html` (la portada) sus datos estructurados y su contenido para lectores sin
 * JavaScript. `api/page.ts` parte de este mismo HTML y cambia ambos para cada ciudad o artículo.
 */
export function seoPlugin(): Plugin {
  return {
    name: "seo-portada",
    transformIndexHtml(html) {
      return html
        .replace(
          "</head>",
          `    ${ESTILO_SIN_JS}\n    <script type="application/ld+json" id="ld-pagina">${ldTexto(portadaLd())}</script>\n  </head>`,
        )
        .replace('<div id="root"></div>', `<div id="root">${MARCA_INICIO}${portadaHtml()}${MARCA_FIN}${SIN_ARRANQUE}</div>`);
    },
  };
}
