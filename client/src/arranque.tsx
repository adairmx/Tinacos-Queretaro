/**
 * La primera pantalla de la portada, de cada ciudad, del blog y de un artículo, dibujada al construir el sitio con
 * los mismos componentes que usa la app. Va dentro del HTML para que se vea en cuanto llega la hoja de
 * estilo, sin esperar a que baje y corra todo el JavaScript; la app la reemplaza al arrancar.
 *
 * No se usa en el navegador: lo corre `vite-plugin-arranque.ts` en Node. Tiene que dibujar lo mismo que la
 * página de verdad en su primer momento; si no, el celular ve un brinco y Chrome vuelve a contar el LCP.
 */
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { citiesData } from "@shared/cities";
import { ALTO } from "@/components/CitySuggestion";
import Navbar from "@/components/sections/Navbar";
import HeroClassic from "@/components/sections/HeroClassic";
import HeroCiudad from "@/components/sections/HeroCiudad";
import MobileActionFooter from "@/components/sections/MobileActionFooter";
import { EncabezadoArticulo, PortadaArticulo } from "@/components/blog/EncabezadoArticulo";
import { EncabezadoBlog, FiltroCategorias } from "@/components/blog/EncabezadoBlog";
import { FeaturedPost } from "@/components/blog/FeaturedPost";

export { FONDO_SIZES, FONDO_SRCSET } from "@/components/sections/HeroImage";

function dibujar(ruta: string, pantalla: ReactElement) {
  const html = renderToStaticMarkup(
    <QueryClientProvider client={new QueryClient()}>
      <StaticRouter location={ruta}>{pantalla}</StaticRouter>
    </QueryClientProvider>,
  );
  // React agrega por su cuenta precargas de imágenes y el hueco de AdSense no debe existir aquí: el anuncio
  // lo pide la app cuando arranca. La caja conserva su alto, así que nada se mueve.
  return html.replace(/<link rel="preload"[^>]*>/g, "").replace(/<ins\b[^>]*><\/ins>/g, "");
}

/** Portada y ciudades: menú, encabezado y la barra fija de Llamar / WhatsApp. */
const conEncabezado = (encabezado: ReactElement) => (
  <div className="min-h-screen bg-background font-sans pb-16 md:pb-0">
    <Navbar />
    <main>{encabezado}</main>
    <MobileActionFooter />
  </div>
);

export const portada = () => dibujar("/", conEncabezado(<HeroClassic />));

export const ciudades = () =>
  Object.fromEntries(
    Object.values(citiesData).map((city) => [
      city.slug,
      dibujar(`/${city.slug}`, conEncabezado(<HeroCiudad city={city} />)),
    ]),
  );

/** Con marcas en lugar de los datos: `api/page.ts` las llena con los de cada artículo. */
export const articulo = () =>
  dibujar(
    "/blog/articulo",
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <div aria-hidden data-hueco-ciudad="" className={ALTO} />
      <main className="flex-1">
        <EncabezadoArticulo
          post={{
            title: "__AR_TITULO__",
            excerpt: "__AR_EXTRACTO__",
            category: "__AR_CATEGORIA__",
            date: "__AR_FECHA__",
            readingTime: "__AR_MINUTOS__" as unknown as number,
          }}
          esCelular
          // En computadora no hay anuncio bajo el título: la caja se esconde con CSS.
          claseAnuncio="mt-5 lg:hidden"
        />
        <div className="container mx-auto max-w-6xl px-4 py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          <article className="mx-auto min-w-0 max-w-[44rem] lg:mx-0">
            <PortadaArticulo post={{ title: "__AR_TITULO__", image: "__AR_IMAGEN__" }} />
          </article>
        </div>
      </main>
    </div>,
  );

/**
 * La lista del blog, con marcas para el artículo destacado. De las categorías sólo sale «Todo»: las demás van
 * en el mismo renglón y la app las agrega sin mover nada.
 */
export const blog = () =>
  dibujar(
    "/blog",
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <main className="flex-1">
        <EncabezadoBlog busqueda="" onBuscar={() => undefined} />
        <div className="container mx-auto max-w-6xl px-4 py-10 md:py-12">
          <FiltroCategorias categorias={[]} activa={null} onElegir={() => undefined} />
          <FeaturedPost
            post={{
              slug: "__AR_SLUG__",
              title: "__AR_TITULO__",
              excerpt: "__AR_EXTRACTO__",
              image: "__AR_IMAGEN__",
              readingTime: "__AR_MINUTOS__" as unknown as number,
            }}
          />
        </div>
      </main>
    </div>,
  );
