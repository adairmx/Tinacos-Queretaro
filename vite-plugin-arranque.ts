import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { build, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react";
import { conArranque } from "./shared/seo-html";

/**
 * Pinta al construir el sitio la primera pantalla de la portada, las ciudades, el blog y los artículos
 * (`client/src/arranque.tsx`), para que el celular la vea sin esperar al JavaScript:
 *
 * - la de la portada queda dentro de `dist/public/index.html`;
 * - las de las ciudades y las plantillas del blog y de los artículos, en `dist/public/arranque.json`, que lee `api/page.ts`.
 *
 * Los componentes se construyen aparte para Node, con los mismos alias: así las imágenes salen con la misma
 * dirección (con su huella) que en el sitio.
 */
export function arranquePlugin(): Plugin {
  let config: ResolvedConfig;

  return {
    name: "arranque",
    apply: "build",
    configResolved(resuelta) {
      config = resuelta;
    },
    closeBundle: {
      sequential: true,
      async handler() {
        const raiz = path.resolve(config.root, "..");
        const salida = config.build.outDir;
        const temporal = path.resolve(raiz, "node_modules/.arranque");

        await build({
          configFile: false,
          root: config.root,
          logLevel: "warn",
          plugins: [react()],
          resolve: { alias: config.resolve.alias },
          css: { postcss: { plugins: [] } },
          build: {
            ssr: path.resolve(config.root, "src/arranque.tsx"),
            outDir: temporal,
            emptyOutDir: true,
            minify: false,
            assetsInlineLimit: config.build.assetsInlineLimit,
            rollupOptions: { output: { format: "esm", entryFileNames: "arranque.mjs" } },
          },
        });

        const paginas = await import(`${pathToFileURL(path.join(temporal, "arranque.mjs")).href}?v=${Date.now()}`);

        // Sólo se adelanta la foto de fondo. Las letras no: medido en 3G lento, adelantar Montserrat e Inter
        // retrasaba la foto (el LCP) de 3.8 a 6.3 s.
        const datos = {
          fondo:
            `<link rel="preload" as="image" type="image/webp" imagesrcset="${paginas.FONDO_SRCSET}" ` +
            `imagesizes="${paginas.FONDO_SIZES}" fetchpriority="high" data-arranque />`,
          ciudades: paginas.ciudades() as Record<string, string>,
          articulo: paginas.articulo() as string,
          blog: paginas.blog() as string,
        };
        fs.writeFileSync(path.join(salida, "arranque.json"), JSON.stringify(datos));

        const index = path.join(salida, "index.html");
        fs.writeFileSync(
          index,
          conArranque(fs.readFileSync(index, "utf8"), {
            ruta: "/",
            html: paginas.portada(),
            precargas: [datos.fondo],
          }),
        );
        fs.rmSync(temporal, { recursive: true, force: true });
      },
    },
  };
}
