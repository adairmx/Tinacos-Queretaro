import { lazy, Suspense, useEffect, type ReactNode } from "react";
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
// El blog, los términos y el panel se bajan aparte, sólo al visitarlos.
import { AdminBlog, AdminLeads, Articulo, Blog, Terminos, precargarRuta } from "./rutas-diferidas";

// Los avisos emergentes (formulario enviado, error) nunca se ven al entrar: su librería baja después del
// primer dibujo. Un aviso lanzado antes de que llegue no se pierde: `use-toast` lo guarda y aparece al llegar.
const Toaster = lazy(() => import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })));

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
      precargarRuta(enlace.pathname);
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
    const espera = window.setTimeout(() => void Articulo.cargar().catch(() => undefined), 2000);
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
          <Route path="/blog" element={publica(<Blog.Pagina />)} />
          <Route path="/blog/:slug" element={publica(<Articulo.Pagina />)} />
          <Route path="/admin/blog" element={admin(<AdminBlog.Pagina />)} />
          <Route path="/admin/leads" element={admin(<AdminLeads.Pagina />)} />
          <Route path="/terminos" element={publica(<Terminos.Pagina />)} />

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
