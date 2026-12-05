import { createRoot } from "react-dom/client";
import App from "./App";
import { precargarRuta } from "./rutas-diferidas";
import "./fuentes.css";
import "./index.css";
import { iniciarMedicion } from "./lib/medicion";

iniciarMedicion();

const raiz = createRoot(document.getElementById("root")!);
const pintar = () => raiz.render(<App />);

// Entrada directa al blog, a un artículo o a los términos: su archivo ya viene bajando desde el <head>
// (vite-plugin-precarga-rutas.ts). Se le espera un momento para pintar la página de una vez, en lugar de
// enseñar primero una pantalla de espera; si tarda más de 2.5 s se pinta la espera, con el menú.
const pagina = precargarRuta(window.location.pathname);
if (pagina) Promise.race([pagina, new Promise((listo) => setTimeout(listo, 2500))]).then(pintar);
else pintar();
