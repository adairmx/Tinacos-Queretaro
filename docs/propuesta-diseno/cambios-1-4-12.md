# Mejoras 1, 4 y 12 aplicadas (5 de diciembre de 2026)

Arreglos de celular, botón de WhatsApp verde y legible, y tamaño de toque. Hecho en la rama `claude/diseno-tendencias-956ff1`; sin publicar.

## Antes y después, medido

Medido en 16 páginas (portada, las 12 ciudades, el blog, un artículo y términos) a 360, 375 y 1366 px de ancho.

| Medida | Antes | Después |
|---|---|---|
| Páginas con algo fuera de la pantalla, a 360 px | 16 de 16 | 0 |
| Páginas con algo fuera de la pantalla, a 375 px | 11 de 16 | 0 |
| Botón ☰ fuera o cortado, a 360 px | 14 de 16 | 0 |
| Botón ☰ fuera o cortado, a 375 px | 10 de 16 | 0 |
| «Agendar Mi Servicio en…» cortado, a 360 px | 12 de 12 ciudades | 0 |
| Contraste de los botones de WhatsApp | 1.98 a 1 (letra blanca) | 7.33 a 1 (letra oscura) |
| Botones naranjas con letra blanca | 2.17 a 1 | Ya no hay; «Cotizar Ahora» queda en 9.31 a 1 |
| Botones y enlaces de menos de 44 px de alto, a 375 px | 331 en las 16 páginas | 0 |
| Lo mismo, a 1366 px | 436 | 5 (índice del artículo, que en computadora se usa con ratón) |

## Qué cambió a la vista

- **Encabezado en celular:** logo y letrero más chicos, nombre de ciudad recortado con «…» y botón de menú de 44 px que siempre cabe.
- **Botón final de las ciudades:** el texto se parte en dos líneas en vez de salirse.
- **Círculo flotante de WhatsApp:** ya no sale en celular en la portada ni en las ciudades (ahí está la barra de abajo). En computadora se queda, y en «Términos» también porque esa página no tiene barra.
- **Botones de WhatsApp:** todos verdes con letra oscura, incluidos los «Agendar» de las tarjetas de precio, que abren WhatsApp. El paquete destacado se sigue distinguiendo por su marco y su etiqueta.
- **Naranja:** queda en etiquetas («Más Popular», «Servicio #1…»). El botón «Cotizar Ahora» del menú y la franja de ciudad sugerida usan letra oscura sobre naranja.
- **Logo de Google** en reseñas: dibujado en el propio sitio; ya no se pide a Wikipedia. Lo mismo el ícono del círculo de WhatsApp.
- **Contacto:** el correo ya no se sale del margen.
- **Pie de página:** las ciudades y los enlaces legales miden 44 px de alto; en celular se quitaron los puntos separadores, que quedaban sueltos al partirse el renglón.
- **Portada:** ningún texto cambió. Sólo colores, tamaños y acomodo.

## Capturas

| | Antes | Después |
|---|---|---|
| Portada, 360 px | ![](21-antes-portada-360.jpg) | ![](21-despues-portada-360.jpg) |
| Toluca, 360 px | ![](22-antes-toluca-360.jpg) | ![](22-despues-toluca-360.jpg) |
| Monterrey, 360 px | ![](23-antes-monterrey-360.jpg) | ![](23-despues-monterrey-360.jpg) |
| Monterrey, botón final | ![](24-antes-monterrey-360-final.jpg) | ![](24-despues-monterrey-360-final.jpg) |
| Cancún, 375 px | ![](25-antes-cancun-375.jpg) | ![](25-despues-cancun-375.jpg) |
| Portada, precios | ![](26-antes-portada-375-precios.jpg) | ![](26-despues-portada-375-precios.jpg) |
| Portada, contacto | ![](27-antes-portada-375-contacto.jpg) | ![](27-despues-portada-375-contacto.jpg) |
| Portada, pie | ![](28-antes-portada-375-pie.jpg) | ![](28-despues-portada-375-pie.jpg) |
| Artículo, 375 px | ![](29-antes-articulo-375.jpg) | ![](29-despues-articulo-375.jpg) |
| Portada, computadora | ![](30-antes-portada-1366.jpg) | ![](30-despues-portada-1366.jpg) |

## Lo que queda pendiente

- **Botón «Enviar Mensaje» del formulario:** letra blanca sobre el azul de la marca, 4.08 a 1. No es botón de WhatsApp ni naranja, así que no se tocó. Arreglarlo implica oscurecer un poco el azul en todo el sitio.
- **Botón «Llamar» de la barra de abajo:** letra azul sobre blanco, también 4.08 a 1. Mismo motivo.
- **Etiquetas naranjas con letra blanca** («Más Popular», «Servicio #1 en Querétaro»): 2.17 a 1. Se dejaron como estaban porque el naranja se queda para etiquetas.
- **Índice del artículo en computadora:** renglones de 27 px. En celular sí miden 44.
- **Enlaces dentro de párrafos** (por ejemplo ciudades mencionadas en un artículo): miden lo que mide el renglón. Es lo normal en texto corrido.
- **Componentes sin usar** (`TrustBadge`, `QuickQuoteCard`): se actualizaron igual para que no revivan con el estilo viejo.
