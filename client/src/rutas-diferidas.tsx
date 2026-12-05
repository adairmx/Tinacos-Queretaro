import { lazy, useState, type ComponentType } from "react";

/**
 * Páginas que no van en el paquete principal: se bajan sólo al visitarlas. El blog trae el lector de
 * Markdown, que pesa casi tanto como todo lo demás junto, y el panel no le sirve a ningún cliente.
 * La portada y las ciudades (a donde llegan los anuncios) NO van aquí: se importan directo en `App.tsx`.
 *
 * Quien entra directo a una de estas páginas no las pide en fila: `vite-plugin-precarga-rutas.ts` las
 * adelanta desde el `<head>` y `main.tsx` espera a que lleguen antes de pintar (ver `precargarRuta`).
 */
type Modulo = { default: ComponentType };

const RECARGA_POR_VERSION = "recarga-por-version";

/**
 * Al publicar una versión nueva cambian los nombres de los archivos, y una pestaña abierta desde antes
 * pide uno que ya no existe. Se recarga una vez (no más de una por minuto) para traer la versión nueva.
 */
function recargarUnaVez<T>(error: unknown): Promise<T> {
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
}

function diferida<T extends Modulo>(importar: () => Promise<T>) {
  let lista: ComponentType | undefined;
  let promesa: Promise<T> | undefined;

  /** Baja la página (una sola vez). Si falla no recarga nada: adelantar es opcional y se puede reintentar. */
  const cargar = () =>
    (promesa ??= importar().then(
      (modulo) => {
        lista = modulo.default;
        return modulo;
      },
      (error: unknown) => {
        promesa = undefined;
        throw error;
      },
    ));

  const Perezosa = lazy(() => cargar().catch((error: unknown) => recargarUnaVez<T>(error)));

  /**
   * Si el archivo ya llegó (entrada directa, o enlace que se adelantó al tocarlo) se pinta de una vez.
   * `lazy` sola no basta: aun con el archivo listo enseña primero la pantalla de espera, y React la deja
   * 300 ms antes de cambiarla. Se decide una vez por montaje para no remontar la página a medio uso.
   */
  function Pagina() {
    const [Directa] = useState(() => lista);
    return Directa ? <Directa /> : <Perezosa />;
  }

  return { Pagina, cargar };
}

export const Blog = diferida(() => import("@/pages/Blog"));
export const Articulo = diferida(() => import("@/pages/BlogPost"));
export const Terminos = diferida(() => import("@/pages/Terminos"));
export const AdminBlog = diferida(() => import("@/pages/AdminBlog"));
export const AdminLeads = diferida(() => import("@/pages/AdminLeads"));

function paginaDeLaRuta(ruta: string) {
  if (ruta === "/blog") return Blog;
  if (ruta.startsWith("/blog/")) return Articulo;
  if (ruta === "/terminos") return Terminos;
  if (ruta === "/admin/blog") return AdminBlog;
  if (ruta === "/admin/leads") return AdminLeads;
  return undefined;
}

/**
 * Empieza a bajar la página de esa ruta, si es de las diferidas. La promesa nunca falla: termina cuando
 * la página llegó o cuando no se pudo (en ese caso se vuelve a intentar al entrar a ella).
 */
export function precargarRuta(ruta: string): Promise<void> | undefined {
  const pagina = paginaDeLaRuta(ruta.replace(/\/+$/, "") || "/");
  return pagina?.cargar().then(
    () => undefined,
    () => undefined,
  );
}
