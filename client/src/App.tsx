import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { vistaDePagina } from "@/lib/medicion";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import ScrollToTop from "@/components/ScrollToTop";
import AdRouteGuard from "@/components/AdRouteGuard";
import Navbar from "@/components/sections/Navbar";
import NotFound from "@/pages/not-found";
// Portada y ciudades son a donde llegan los anuncios: van en el paquete principal, sin esperar otro archivo.
import Home from "@/pages/Home";
import CityPage from "@/pages/CityPage";

type Modulo = { default: ComponentType };

const RECARGA_POR_VERSION = "recarga-por-version";

/**
 * Al publicar una versión nueva cambian los nombres de los archivos, y una pestaña abierta desde antes
 * pide uno que ya no existe. Se recarga una vez (no más de una por minuto) para traer la versión nueva.
 */
function conRecarga<T extends Modulo>(cargar: () => Promise<T>) {
  return () =>
    cargar().catch((error: unknown) => {
      try {
        const ultima = Number(sessionStorage.getItem(RECARGA_POR_VERSION) ?? 0);
        if (Date.now() - ultima > 60_000) {
          sessionStorage.setItem(RECARGA_POR_VERSION, String(Date.now()));
          window.location.reload();
          return new Promise<T>(() => {}); // la página se está recargando: se queda la pantalla de espera
        }
      } catch {
        /* sin sessionStorage (modo privado estricto): se reporta el error tal cual */
      }
      throw error;
    });
}

// El resto de las páginas se baja sólo al visitarlas. El blog trae el lector de Markdown, que pesa casi
// tanto como todo lo demás junto, y el panel de administración no le sirve a ningún cliente.
// `vite-plugin-precarga-rutas.ts` adelanta estos archivos desde el HTML cuando se entra directo a ellas.
const cargarBlog = conRecarga(() => import("@/pages/Blog"));
const cargarArticulo = conRecarga(() => import("@/pages/BlogPost"));
const cargarTerminos = conRecarga(() => import("@/pages/Terminos"));
const Blog = lazy(cargarBlog);
const BlogPost = lazy(cargarArticulo);
const Terminos = lazy(cargarTerminos);
const AdminBlog = lazy(conRecarga(() => import("@/pages/AdminBlog")));
const AdminLeads = lazy(conRecarga(() => import("@/pages/AdminLeads")));
// Los avisos emergentes (formulario enviado, error) nunca se ven al entrar: su librería baja después del
// primer dibujo. Un aviso lanzado antes de que llegue no se pierde: `use-toast` lo guarda y aparece al llegar.
const Toaster = lazy(() => import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })));

function cargaDeLaRuta(ruta: string) {
  if (ruta === "/blog") return cargarBlog;
  if (ruta.startsWith("/blog/")) return cargarArticulo;
  if (ruta === "/terminos") return cargarTerminos;
  return undefined;
}

const sinError = () => {
  /* adelantar es opcional: si falla, se vuelve a intentar al entrar a la página */
};

/** Manda una vista de página a Meta y Google en cada cambio de ruta (el sitio no recarga al navegar). */
function MedirVistas() {
  const { pathname } = useLocation();
  useEffect(() => vistaDePagina(pathname), [pathname]);
  return null;
}

/** Empieza a bajar una página en cuanto el dedo o el cursor toca su enlace, para que al entrar ya esté. */
function AdelantarPaginas() {
  const { pathname } = useLocation();

  useEffect(() => {
    const alTocar = (evento: Event) => {
      const enlace = (evento.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!enlace || enlace.origin !== window.location.origin) return;
      cargaDeLaRuta(enlace.pathname)?.().catch(sinError);
    };
    const opciones = { passive: true, capture: true };
    document.addEventListener("touchstart", alTocar, opciones);
    document.addEventListener("mouseover", alTocar, opciones);
    return () => {
      document.removeEventListener("touchstart", alTocar, opciones);
      document.removeEventListener("mouseover", alTocar, opciones);
    };
  }, []);

  // Quien está en la lista del blog casi siempre abre un artículo.
  useEffect(() => {
    if (pathname !== "/blog") return;
    const espera = window.setTimeout(() => cargarArticulo().catch(sinError), 2000);
    return () => window.clearTimeout(espera);
  }, [pathname]);

  return null;
}

/** Mientras llega la página: el mismo menú que va a traer, para que no se vea en blanco ni brinque al aparecer. */
function EnEspera() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <div className="flex-1" aria-busy="true" />
    </div>
  );
}

const publica = (pagina: ReactNode) => <Suspense fallback={<EnEspera />}>{pagina}</Suspense>;
/** El panel abre con fondo oscuro (`AdminGate`): la espera usa el mismo para no destellar en blanco. */
const admin = (pagina: ReactNode) => (
  <Suspense fallback={<div className="min-h-screen bg-[#0f0f11]" aria-busy="true" />}>{pagina}</Suspense>
);

function CityDirectWrapper({ citySlug }: { citySlug: string }) {
  return <CityPage />;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AdRouteGuard />
      <MedirVistas />
      <AdelantarPaginas />
      {/* Sin `TooltipProvider`: ninguna página usa `Tooltip`, y traerlo aquí cargaba su librería a todos.
          Si algún día se usa uno, envuélvelo con su propio `TooltipProvider`. */}
      <QueryClientProvider client={queryClient}>
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={publica(<Blog />)} />
          <Route path="/blog/:slug" element={publica(<BlogPost />)} />
          <Route path="/admin/blog" element={admin(<AdminBlog />)} />
          <Route path="/admin/leads" element={admin(<AdminLeads />)} />
          <Route path="/terminos" element={publica(<Terminos />)} />

          {/* Rutas SEO Local por Metrópoli */}
          <Route path="/queretaro" element={<Navigate to="/" replace />} />
          <Route path="/ciudades/:citySlug" element={<CityPage />} />
          <Route path="/cdmx" element={<CityPage />} />
          <Route path="/edomex" element={<CityPage />} />
          <Route path="/guadalajara" element={<CityPage />} />
          <Route path="/monterrey" element={<CityPage />} />
          <Route path="/puebla" element={<CityPage />} />
          <Route path="/toluca" element={<CityPage />} />
          <Route path="/cuernavaca" element={<CityPage />} />
          <Route path="/leon" element={<CityPage />} />
          <Route path="/merida" element={<CityPage />} />
          <Route path="/san-luis-potosi" element={<CityPage />} />
          <Route path="/aguascalientes" element={<CityPage />} />
          <Route path="/cancun" element={<CityPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
