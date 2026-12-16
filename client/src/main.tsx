import { createRoot } from "react-dom/client";
import App from "./App";
import { precargarRuta } from "./rutas-diferidas";
import { queryClient } from "./lib/queryClient";
import { CLAVE_RESUMENES } from "./hooks/use-resumenes";
import "./fuentes.css";
import "./index.css";
import { iniciarMedicion } from "./lib/medicion";

iniciarMedicion();

// En un artículo, `api/page.ts` deja sus datos dentro de la página: con ellos se pinta de una vez. Luego la
// consulta los vuelve a pedir por su cuenta, por si el artículo cambió desde que se guardó la página.
const datos = document.getElementById("datos-articulo")?.textContent;
if (datos) {
  const post = JSON.parse(datos) as { slug: string };
  queryClient.setQueryData([`/api/blog/${post.slug}`], post);
}
// Y en la lista del blog, las tarjetas.
const lista = document.getElementById("datos-blog")?.textContent;
if (lista) queryClient.setQueryData(CLAVE_RESUMENES, JSON.parse(lista));

const contenedor = document.getElementById("root")!;
// ¿Ya se está viendo la primera pantalla que venía en el HTML? (`shared/seo-html.ts`)
const yaSeVe = Array.from(contenedor.children).some((e) => !["contenido-sin-js", "arranque"].includes(e.id) && e.tagName !== "SCRIPT");
const raiz = createRoot(contenedor);
const pintar = () => raiz.render(<App />);

// Entrada directa al blog, a un artículo o a los términos: su archivo ya viene bajando desde el <head>
// (vite-plugin-precarga-rutas.ts). Se le espera un momento para pintar la página de una vez, en lugar de
// enseñar primero una pantalla de espera; si tarda más de 2.5 s se pinta la espera, con el menú.
// Cuando ya se ve la primera pantalla del HTML se espera lo que haga falta: la espera la borraría.
const pagina = precargarRuta(window.location.pathname);
if (!pagina) pintar();
else if (yaSeVe) pagina.then(pintar);
else Promise.race([pagina, new Promise((listo) => setTimeout(listo, 2500))]).then(pintar);
