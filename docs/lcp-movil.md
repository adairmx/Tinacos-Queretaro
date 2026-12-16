# LCP en celular (12 dic 2026)

Search Console marcaba 41 URL «malas» por LCP de más de 4 s en celular.

## Qué retrasaba el LCP

El HTML llegaba con la pantalla en blanco: lo que Google mide como LCP no existía hasta que bajaban y
corrían unos 150–200 KB (comprimidos) de JavaScript.

| Página | Elemento LCP | Qué lo retrasaba |
|---|---|---|
| Portada y ciudades | La foto de fondo del encabezado | El navegador se enteraba de ella hasta que React la dibujaba |
| Artículo | El título (`h1`) | JavaScript principal + el del artículo + esperar `/api/blog/<slug>` |

## Qué se hizo

1. **La primera pantalla viene pintada en el HTML.** Al construir el sitio se dibuja con los mismos
   componentes de React (`client/src/arranque.tsx` y `vite-plugin-arranque.ts`): menú, encabezado, foto y
   barra de Llamar / WhatsApp; en artículos, título, resumen, datos y portada. React la reemplaza al
   arrancar por lo mismo, así que no se ve ningún cambio y Chrome no vuelve a contar el LCP.
2. **Los datos del artículo vienen dentro de la página**, así que no espera a la API para pintar.
3. **Precargas** de lo que se ve primero: la foto de fondo (portada y ciudades) y la portada del artículo.
   Las letras no se precargan: se probó y empeoraba (la foto de la portada en 3G lento pasaba de 3.8 a
   6.3 s, porque las letras le quitaban ancho de banda).

Descartado: renderizar e hidratar toda la app en el servidor (SSR). Es un cambio mucho más grande y con
riesgo de errores de hidratación (tamaño de pantalla, `localStorage`), y para el LCP basta la primera
pantalla.

## Antes y después

Segundos (mediana de 3 corridas). Celular de 412 × 823, build de producción servido en local.

**4G de gama media** (1.6 Mbps y 150 ms, la red que simula PageSpeed en celular; procesador 2× más lento)

El procesador se frenó 2× y no 4× porque la computadora donde se midió ya es lenta; la tabla de 4× queda
como caso desfavorable.

| Página | FCP antes | FCP después | LCP antes | LCP después | CLS antes | CLS después |
|---|---|---|---|---|---|---|
| Artículo | 1.69 | 1.07 | 1.96 | **1.07** | 0.004 | 0.004 |
| Portada `/` | 1.57 | 0.96 | 2.42 | **1.04** | 0.033 | 0.032 |
| Ciudad `/toluca` | 1.52 | 0.99 | 2.01 | **1.06** | 0.004 | 0.004 |

**Celular más lento** (misma red, procesador 4× más lento)

| Página | FCP antes | FCP después | LCP antes | LCP después | CLS antes | CLS después |
|---|---|---|---|---|---|---|
| Artículo | 1.93 | 1.26 | 2.52 | **1.26** | 0.005 | 0.004 |
| Portada `/` | 2.00 | 1.10 | 2.84 | **1.11** | 0.033 | 0.031 |
| Ciudad `/toluca` | 1.96 | 1.14 | 2.00 | **1.15** | 0.004 | 0.004 |

**3G lento** (400 kbps, 400 ms, procesador 2× más lento)

| Página | FCP antes | FCP después | LCP antes | LCP después | CLS antes | CLS después |
|---|---|---|---|---|---|---|
| Artículo | 5.69 | 3.49 | 5.96 | **3.49** | 0.005 | 0.004 |
| Portada `/` | 4.58 | 3.07 | 7.76 | **3.82** | 0.032 | 0.032 |
| Ciudad `/toluca` | 4.52 | 3.00 | 7.60 | **3.86** | 0.003 | 0.003 |

También se probaron en 4G, a 823 y 915 px de alto, el artículo de título más largo, el de resumen más largo,
uno con portada subida al almacén y `/cdmx`: todos entre 1.0 y 1.5 s. En pantallas altas la portada del
artículo llega a ser el LCP y bajó de 3.1 a 1.2–1.5 s.

**No mejoró:** la lista `/blog` (LCP 1.5 s en 412 × 823, pero 3.7 s en pantallas altas) porque espera
`/api/blog`, que manda todos los artículos completos (~190 KB comprimidos). `/terminos` sigue igual (1.45 s).

### Qué tan confiable es

- Es laboratorio, no datos reales. En local no cargan GA4, el píxel de Meta ni AdSense, y el servidor usa
  HTTP/1.1; en el sitio publicado los tiempos absolutos serán otros. La comparación antes/después es pareja.
- La API y la base se imitaron con los datos públicos del sitio y 100 ms de espera por respuesta.
- Search Console promedia 28 días: la mejora tardará unas cuatro semanas en verse completa.
- Cada página pesa 3–4 KB más (comprimida) por la primera pantalla incluida.

## Qué se comprobó

- El HTML del servidor de `/`, `/toluca`, `/blog`, un artículo, `/terminos` y dos direcciones que no existen:
  título, etiquetas `meta`, canonical, robots, JSON-LD y contenido sin JavaScript **idénticos** a los de
  antes; las inexistentes siguen dando 404 con `noindex`. Lo único nuevo es la primera pantalla (dentro de
  `<template>`), las precargas y los datos del artículo.
- La primera pantalla sin JavaScript de la app contra la ya armada por React, a 360, 412 y 1366 px: mismas
  posiciones en portada y ciudades; en artículos, la única diferencia es la franja de ciudad que llega
  después desde `/api/geo`, igual que antes.
- Mismos anuncios (17 espacios en el artículo de prueba, 3 en la lista) y mismos párrafos; navegación
  interna, `/admin` y 404 sin errores en consola.
- Un toque en WhatsApp o Llamar antes de que arranque la app se cuenta como contacto al arrancar.
- `npx tsc --noEmit` (y el de `api/`) y `npm run build` pasan.

## Al publicar

- No se probó en Vercel. En la vista previa o ya publicado: abrir `/arranque.json` (debe responder) y ver el
  código fuente de `/toluca` y de un artículo (deben traer `<template id="arranque">`; el artículo, además,
  `id="datos-articulo"`). Si `api/page.ts` no logra leer `arranque.json`, la página sale como antes y deja
  `Arranque error` en los registros.
- Confirmar en GA4 y en Meta que sigan llegando `PageView` y `Contact`.
- Medir `/`, `/toluca` y un artículo en PageSpeed Insights.

## Cuidado al cambiar el sitio

- Si cambia lo que se ve primero en portada, ciudad o artículo, hay que hacerlo en los componentes
  compartidos (`HeroClassic`, `HeroCiudad`, `EncabezadoArticulo`, `PortadaArticulo`). Si se agrega algo
  arriba de ellos en la página (un aviso, una franja), agregarlo también en `arranque.tsx`.
- Un dato nuevo del artículo en el encabezado necesita su marca `__AR_…__` en `arranque.tsx` y en
  `api/page.ts`.
- Antes de que llegue el JavaScript, los enlaces (WhatsApp, llamar, menú del logo) ya funcionan; el botón
  del menú, el selector de ciudad y el selector de servicio todavía no.

## Lista del blog (16 dic 2026)

La lista ya también trae su primera pantalla en el HTML (encabezado y artículo destacado, `EncabezadoBlog` y
`FeaturedPost`) y las tarjetas dentro de la página. `/api/blog?resumen=1` manda los artículos sin su texto:
11 KB en vez de 215 KB comprimidos. La usan la lista y los «Artículos relacionados» de cada artículo. La lista
completa sólo se baja al usar el buscador, que busca también dentro del texto.

LCP en segundos, misma prueba de arriba (mediana de 3, procesador 2×):

| Pantalla | 4G antes | 4G después | 3G lento antes | 3G lento después | CLS antes → después |
|---|---|---|---|---|---|
| 412 × 823 | 1.95 | **1.23** | 5.39 | **3.28** | 0.057 → 0.001 |
| 412 × 915 | 5.56 | **2.76** | 5.44 | 8.29 | 0.054 → 0.001 |

En 412 × 915 con 3G lento la pantalla se ve antes (3.28 s contra 5.44 s), pero Chrome vuelve a contar la foto
del destacado cuando arranca la app y por eso el LCP sale más alto. Con las barras del navegador casi ningún
celular muestra 915 px de alto.

Adelantar la foto sin pintar el encabezado en el HTML empeoraba: le quitaba red al JavaScript (2.46 s en 4G).
