import heroBg from "@assets/generated_images/clean_blue_water_surface_background.webp";
import heroBg640 from "@assets/generated_images/clean_blue_water_surface_background-640.webp";
import heroBg960 from "@assets/generated_images/clean_blue_water_surface_background-960.webp";
import heroBgFallback from "@assets/generated_images/clean_blue_water_surface_background.png";

/** Las mismas medidas usa la precarga del HTML (`src/arranque.tsx`): así el navegador baja el archivo una sola vez. */
export const FONDO_SRCSET = `${heroBg640} 640w, ${heroBg960} 960w, ${heroBg} 1024w`;
export const FONDO_SIZES = "(max-width: 640px) 50vw, 100vw";

/**
 * Foto de fondo del encabezado (portada y ciudades).
 *
 * El original mide 1024 × 1024 (86 KB). Al celular se le manda la versión de 640 px (30 KB) o la de 960 px
 * (48 KB): es un fondo de agua bajo un velo azul, así que no hace falta la nitidez completa y por eso
 * `sizes` le dice al navegador que en pantallas chicas ocupa la mitad del ancho.
 * Llena su contenedor (que debe ser `absolute inset-0`), así que no mueve nada al cargar.
 */
export default function HeroImage({ alt }: { alt: string }) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={FONDO_SRCSET}
        sizes={FONDO_SIZES}
      />
      <img
        src={heroBgFallback}
        alt={alt}
        className="w-full h-full object-cover"
        width="1024"
        height="1024"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}
