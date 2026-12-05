import type { Plugin } from "vite";

/**
 * Las páginas que no son de entrada de anuncios (blog, artículo, términos) van en archivos aparte
 * (`client/src/rutas-diferidas.tsx`). Sin ayuda, quien entra directo a un artículo los pide en fila:
 * primero el paquete principal y, sólo cuando éste ya corrió, el del artículo. Este plugin deja en el
 * `<head>` un script mínimo que, según la dirección, pide los archivos de esa página desde el principio,
 * junto con el paquete principal.
 *
 * En un artículo pide además sus datos (`/api/blog/<slug>`): la app los necesita en cuanto arranca, y así
 * la función y la base de datos trabajan mientras baja el código. Tiene que coincidir con la petición de
 * `client/src/lib/queryClient.ts` (misma dirección, con credenciales); si no, el navegador la haría dos veces.
 *
 * Va dentro de `index.html` porque `api/page.ts` usa ese mismo HTML para todas las rutas. El panel de
 * administración no se adelanta: no es de clientes.
 */
const RUTAS: { cuando: string; pagina: string }[] = [
  { cuando: 'p=="/blog"', pagina: "/client/src/pages/Blog.tsx" },
  { cuando: 'p.indexOf("/blog/")==0', pagina: "/client/src/pages/BlogPost.tsx" },
  { cuando: 'p=="/terminos"', pagina: "/client/src/pages/Terminos.tsx" },
];

interface Trozo {
  type: "chunk";
  fileName: string;
  isEntry: boolean;
  facadeModuleId: string | null;
  imports: string[];
}

export function precargaRutasPlugin(): Plugin {
  return {
    name: "precarga-rutas",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const trozos = Object.values(ctx.bundle).filter((t) => t.type === "chunk") as unknown as Trozo[];
        const porNombre = new Map(trozos.map((t) => [t.fileName, t]));

        /** Un archivo y todo lo que importa de forma estática. */
        const conDependencias = (inicio: Trozo, hasta = new Set<string>()) => {
          if (hasta.has(inicio.fileName)) return hasta;
          hasta.add(inicio.fileName);
          for (const nombre of inicio.imports) {
            const trozo = porNombre.get(nombre);
            if (trozo) conDependencias(trozo, hasta);
          }
          return hasta;
        };

        const entrada = trozos.find((t) => t.isEntry);
        if (!entrada) return html;
        const yaEnLaPagina = conDependencias(entrada);

        const casos: string[] = [];
        for (const { cuando, pagina } of RUTAS) {
          const trozo = trozos.find((t) => t.facadeModuleId?.split("\\").join("/").endsWith(pagina));
          if (!trozo) {
            this.warn(`precarga-rutas: ${pagina} no tiene archivo propio; ¿dejó de cargarse con lazy()?`);
            continue;
          }
          const archivos = Array.from(conDependencias(trozo)).filter((nombre) => !yaEnLaPagina.has(nombre));
          casos.push(`${cuando}?${JSON.stringify(archivos.map((nombre) => `/${nombre}`))}:`);
        }
        if (!casos.length) return html;

        const script =
          `(function(){var d=document,p=location.pathname.replace(/\\/+$/,"")||"/",a=${casos.join("")}[],l,i;` +
          `for(i=0;i<a.length;i++){l=d.createElement("link");l.rel="modulepreload";l.crossOrigin="";l.href=a[i];d.head.appendChild(l)}` +
          // Datos del artículo: /blog/<slug> pide /api/blog/<slug>.
          `if(p.indexOf("/blog/")==0&&p.indexOf("/",6)<0){l=d.createElement("link");l.rel="preload";l.as="fetch";` +
          `l.crossOrigin="use-credentials";l.href="/api"+p;d.head.appendChild(l)}})()`;

        // Arriba del todo, antes de la hoja de estilo: un script en línea que va después de un
        // `<link rel="stylesheet">` no corre hasta que ese CSS termina de bajar.
        const conScript = html.replace(/<meta name="viewport"[^>]*>/, (meta) => `${meta}\n    <script>${script}</script>`);
        if (conScript !== html) return conScript;
        return { html, tags: [{ tag: "script", children: script, injectTo: "head-prepend" }] };
      },
    },
  };
}
