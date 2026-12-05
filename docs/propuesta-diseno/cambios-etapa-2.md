# Segunda etapa aplicada (5 de diciembre de 2026)

Mejoras 2, 3b, 9, 10, 13 y 7 de la propuesta. Hecho en la rama `claude/diseno-tendencias-956ff1`, un commit por mejora; sin publicar.

| Commit | Mejora | Qué hace |
|---|---|---|
| `2513ddf` | 2 (ciudades) | Calificación y los tres precios en la primera pantalla del celular |
| `6d88067` | 3b | Sin animación de entrada; foto del encabezado en tamaños de celular |
| `e1487be` | 9 (ciudades) | Cotizador de dos toques hacia WhatsApp; caja de mensaje más baja |
| `167b9bd` | 10 | Sección «cómo trabajamos» en las 12 ciudades |
| `6ae2231` | 13 | Cada toque a WhatsApp o llamada dice de qué botón salió |
| `b444dc8` | 7 (portada) | Precios sube a quedar después de Reseñas. Commit aparte: se puede dejar fuera |

## Antes y después, medido

Portada y las 12 ciudades, a 360 × 740, 375 × 812 y 1366 × 800. «Antes» es la rama al terminar la primera etapa.

| Medida | Antes | Después |
|---|---|---|
| Ciudades donde título, calificación, precios y WhatsApp caben en la primera pantalla, a 360 × 740 | 0 de 12 | 12 de 12 |
| Lo mismo, a 375 × 812 | 0 de 12 | 12 de 12 |
| Dónde aparecen los precios en una ciudad (Toluca, 360 px) | a 2,406 px: tres pantallas y media abajo | a 422 px |
| Dónde termina el botón de WhatsApp (Toluca, 360 px; el borde útil está a 671 px) | 602 px | 500 px |
| Dónde aparece la calificación (Toluca, 360 px) | 722 px, tapada por la barra de abajo | 262 px |
| Elementos con animación de entrada en el encabezado | 4 en portada, 1 en ciudades | 0 |
| Foto del encabezado que baja el celular | 1024 px, 86 KB | 640 px, 30 KB |
| Foto del encabezado en computadora | 1024 px, 86 KB | Igual (es la más grande que existe) |
| Dónde empiezan los precios en la portada, a 375 px | a 6,005 px | a 3,095 px |
| Lo mismo, a 1366 px | a 3,384 px | a 1,828 px |
| Páginas con algo fuera de la pantalla | 0 | 0 |
| Botones y enlaces de menos de 44 px de alto | 0 | 0 |
| Botones con contraste insuficiente | 1 («Enviar Mensaje», 4.08 a 1) | El mismo: no era parte de esta etapa |

## Qué cambió a la vista

- **Primera pantalla de las ciudades (celular):** título más compacto, «4.9/5 Calificación» pegada al título, y abajo los tres servicios con su precio y el botón verde. Todo cabe sin bajar. No se inventó número de opiniones.
- **Cotizador de dos toques (ciudades):** los tres precios ahora son botones. Se toca el servicio (viene marcado «Tinaco + cisterna») y luego «Agendar por WhatsApp». El mensaje ya va escrito, por ejemplo:

  ```
  Hola, quiero agendar un servicio en Toluca y Metepec.
  Servicio: Paquete Dúo: tinaco + cisterna ($2,200 MXN)
  Colonia:
  Día preferido:
  ```

  Nombre y precio salen de la lista única de precios del sitio (`PRECIOS` en `shared/seo.ts`); no se escribieron otra vez. No se usó `QuickQuoteCard.tsx`: pide nombre y teléfono y guarda un lead antes de abrir WhatsApp, que son más de dos toques; sigue en el código, sin usarse.
- **«Cómo trabajamos» (ciudades):** los cuatro pasos van después de los precios. Opiniones y fotos reales siguen pendientes.
- **Encabezado sin animación:** el título se lee desde el primer instante en portada y ciudades.
- **Portada:** el orden queda encabezado, reseñas, precios, servicios, zonas, preguntas, contacto. No cambió ninguna palabra.
- **Formulario de contacto:** la caja de mensaje ya era opcional (ni el formulario ni el servidor la exigen); ahora mide dos renglones en vez de cuatro. Se probó con la petición interceptada, sin mandar nada a producción: con el mensaje vacío el formulario envía el lead (`notes: ""`) y muestra «¡Mensaje recibido!».
- **Pie de página:** «Tel: 442 501 6667» ahora es un enlace para llamar (mismo texto).

## Medición: de qué botón salió cada contacto

El evento de contacto (Google `contacto`, Meta `Contact`) lleva un dato nuevo, `boton`. Los nombres de los eventos y lo que ya se mandaba no cambiaron.

| `boton` | Dónde |
|---|---|
| `encabezado` | Primera pantalla de la portada («Cotizar por WhatsApp») y de las ciudades («Llamar Directo») |
| `cotizador` | «Agendar por WhatsApp» del cotizador de las ciudades |
| `tarjeta_precio` | Botones de las tarjetas de precio |
| `cierre` | Franja final de las ciudades |
| `barra_abajo` | Barra fija de Llamar / WhatsApp en celular |
| `flotante` | Círculo de WhatsApp en computadora |
| `seccion_contacto` | Teléfono junto al formulario |
| `pie` | Teléfono del pie de página |

Probado en la portada y en Toluca: los 19 botones mandan su `boton`.

Para verlo en los reportes de GA4 hay que dar de alta `boton` como dimensión personalizada de evento (Administrar > Definiciones personalizadas). En Meta llega como parámetro del evento `Contact`.

**Blog:** no se tocó `ServiceCta.tsx`. Para que sus botones manden `articulo` basta agregar `data-boton="articulo"` al elemento raíz de cada variante (hoy líneas 67, 80 y 115), o una sola vez en el contenedor del artículo en `BlogPost.tsx`.

## Lo que no se tocó y hay que saber

- **Etiqueta «Mensaje» del formulario:** para que se lea «Mensaje (opcional)» hay que cambiar un texto de la portada. No se hizo; falta que Adair lo apruebe.
- **HTML que entrega el servidor (`api/page.ts`, `shared/seo-html.ts`):** no se tocó. En la portada sigue en el orden anterior (servicios, zonas, precios), distinto al que ahora arma la página. En las ciudades no incluye «cómo trabajamos». Lo ve quien lee la página sin JavaScript.
- **Tarjetas de precio de las ciudades:** traen los montos escritos a mano en `CityPage.tsx` (ya era así). El cotizador no; las tarjetas quedan por conectar a la lista única.
- **Paquete mal atribuido en la medición (ya pasaba):** los mensajes genéricos que dicen «tinacos y cisternas» (barra de abajo, franja final) se cuentan como paquete `cisterna`. No se corrigió porque cambia lo que ya se manda.
- **Panel de leads:** los enlaces de llamar y WhatsApp a clientes en `/admin` también disparan el evento de contacto en producción. Ahora se distinguen porque llegan sin `boton`.
- **Contraste pendiente de la etapa 1:** «Enviar Mensaje» y «Llamar» (4.08 a 1) y los letreros naranjas con letra blanca.
- **Fuera de alcance por falta de datos:** fotos reales (5), opiniones reales (6), garantía (8) y calificación y precios en el encabezado de la portada.

## Capturas

| Archivo | Qué muestra |
|---|---|
| `31-antes/despues-toluca-360.jpg` | Primera pantalla de una ciudad a 360 × 740 |
| `32-antes/despues-toluca-375.jpg` | Lo mismo a 375 × 812 |
| `33-antes/despues-monterrey-360.jpg` | Ciudad con título más largo, a 360 |
| `34-antes/despues-cancun-375.jpg` | Otra ciudad, a 375 |
| `35-antes/despues-toluca-1366.jpg` | Ciudad en computadora |
| `36-despues-toluca-375-proceso.jpg` | «Cómo trabajamos» en celular (sección nueva) |
| `37-despues-toluca-1366-proceso.jpg` | «Cómo trabajamos» en computadora |
| `38-antes/despues-portada-375-tercera-pantalla.jpg` | Portada, tercera pantalla al bajar: antes servicios, ahora precios |
| `39-antes/despues-portada-1366.jpg` | Portada en computadora (misma vista, ya sin animación) |
| `40-antes/despues-portada-375.jpg` | Portada en celular (misma vista, ya sin animación) |
