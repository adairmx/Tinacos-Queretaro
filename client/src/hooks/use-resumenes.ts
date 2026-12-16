import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { ResumenArticulo } from "@shared/schema";

/** Empieza con "/api/blog" para que se refresque junto con la lista completa al guardar un artículo. */
export const CLAVE_RESUMENES = ["/api/blog", "resumen"];

/** Los artículos sin su texto: lo que usan las tarjetas. La lista completa pesa unas 20 veces más. */
export const useResumenes = (opciones: { refetchOnMount?: "always" } = {}) =>
  useQuery<ResumenArticulo[]>({
    queryKey: CLAVE_RESUMENES,
    queryFn: async () => (await apiRequest("GET", "/api/blog?resumen=1")).json(),
    ...opciones,
  });
