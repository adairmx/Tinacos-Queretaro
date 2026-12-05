# Propuesta de diseño para lavadotinacos.com

5 de diciembre de 2026. Sólo diagnóstico y propuesta: no se cambió nada del sitio.

## Resumen en un minuto

El sitio se ve profesional y ya hace bien lo más importante: precios publicados, WhatsApp y llamada siempre a la mano. Lo que más le resta ventas hoy está en el celular, que es donde llega casi toda la gente:

1. **En 10 de las 12 páginas de ciudad el botón del menú queda fuera de la pantalla**, y en 11 el botón final de «Agendar» sale cortado. Son las páginas a las que llegan los anuncios de Meta.
2. **El precio no se ve en la primera pantalla.** En la portada aparece hasta la pantalla 6 de 12.
3. **Con datos móviles lentos la página tarda de 6 a 16 segundos en mostrar algo.** Con wifi aparece en menos de un segundo.
4. **No hay ni una foto real** del equipo o de un trabajo, y las reseñas están escritas a mano en el código.

Las tres cosas que haría primero están al final ([sección D](#d-las-3-que-haría-primero)).

Reglas que respeté: en la portada no propongo cambiar título, encabezado ni contenido (marco con ⚠️ lo que sí tocaría textos); los anuncios del blog se quedan; los precios no se tocan.

---

## A. Diagnóstico

Revisé la portada, `/toluca`, `/cancun`, `/blog` y el artículo del dengue, en celular (375 × 812) y en computadora (1366 × 800).

### Lo que ya está bien

- **Barra fija de «Llamar» y «WhatsApp» abajo en celular.** Es el patrón que más recomiendan las pruebas de conversión, y ya lo tienes.
- **Precios publicados y fijos.** De seis competidores revisados, sólo dos publican algún precio. Es una ventaja real.
- **Las ciudades arrancan bien:** botón verde de WhatsApp, botón de llamada y las promesas («Cero anticipos», «4.9/5», «Garantía») en la primera pantalla. El mensaje de WhatsApp ya sale escrito con la ciudad y el paquete.
- **El blog está limpio:** buscador, botones por problema («Agua turbia», «Sarro»), índice del artículo y letra cómoda.
- **Identidad clara:** azul y aqua consistentes, y el dinosaurio se recuerda.
- **El servidor responde rápido** (0.06 a 0.3 s) y la portada no brinca al cargar.

### Lo que falla

**1. El menú se sale de la pantalla en las ciudades (celular).**
El nombre largo de la ciudad empuja el botón ☰ fuera del borde. Medido a 375 px de ancho:

| Queda fuera o cortado | Se ve bien |
|---|---|
| CDMX, Edomex, Guadalajara, Monterrey, Puebla, Toluca, Cuernavaca, San Luis Potosí, Aguascalientes, Cancún | León, Mérida |

En esas mismas páginas el botón final «Agendar Mi Servicio en…» mide entre 440 y 590 px, más que la pantalla, y sale cortado (en 11 de 12).

![Toluca en celular: no hay botón de menú](propuesta-diseno/07-toluca-celular-primera-pantalla.jpg)
![Botón final cortado](propuesta-diseno/09-toluca-celular-boton-cortado.jpg)

**2. Detalles del encabezado y los botones, en todas las páginas (celular).**
- El letrero «MonsterCo» se encima con el selector de ciudad.
- El círculo flotante de WhatsApp tapa el botón «WhatsApp» de la barra de abajo. Son dos botones para lo mismo, uno encima del otro.
- Los logos de Google de la sección de reseñas no cargan (se ve el ícono de imagen rota). Se piden a Wikipedia en vez de estar en el sitio.
- En «Contáctanos» el correo se sale del margen.

![Portada en celular](propuesta-diseno/01-portada-celular-primera-pantalla.jpg)
![Reseñas con el logo de Google roto](propuesta-diseno/03-portada-celular-resenas.jpg)

**3. El precio tarda en aparecer.**
La portada en celular mide 12 pantallas. La primera es una foto de agua con el título y dos botones; los precios llegan en la pantalla 6. En las ciudades están en la segunda pantalla, que es mejor, pero tampoco se ven al llegar.

![Precios de la portada, hasta la pantalla 6](propuesta-diseno/05-portada-celular-precios-pantalla-6.jpg)

**4. Los botones principales cuestan trabajo de leer.**
Letra blanca sobre naranja da un contraste de 2.2 a 1, y blanca sobre verde WhatsApp 2.0 a 1. Lo recomendado es 4.5 a 1 (3 a 1 en letra grande). Al sol, en la azotea, casi no se lee. Además el botón «Cotizar por WhatsApp» de la portada es naranja y en las ciudades es verde: la gente reconoce WhatsApp por el verde.

**5. No hay fotos reales.**
Todas las imágenes del sitio son ilustraciones generadas (agua, un tinaco, una cisterna). No aparece ningún técnico, camioneta, equipo ni un antes y después. Para un servicio donde alguien entra a tu casa y sube a tu azotea, es lo que más confianza da.

**6. Las reseñas no se sienten de Google.**
Son cinco textos fijos con iniciales y fechas que nunca cambian («Hace 2 semanas»), en un carrusel que en celular enseña una sola. Las páginas de ciudad no tienen sección de reseñas; sólo el «4.9/5» del encabezado.

**7. Velocidad: bien con wifi, lenta con datos móviles.**

| Prueba | Portada | Toluca | Artículo |
|---|---|---|---|
| Conexión rápida: aparece en | 0.9 s | 0.9 s | 0.7 s |
| Celular modesto con datos lentos: primer contenido | 6.5 a 16.6 s | 7.3 s | 7.5 s |
| Celular modesto con datos lentos: imagen o título principal | 12 a 24 s | 7.5 s | 24 s |

Lo bueno según Google es que lo principal aparezca en 2.5 s o menos. La prueba lenta es una simulación de laboratorio exigente (1.6 Mbps y procesador 4 veces más lento), así que los números reales de tus visitantes serán mejores; conviene confirmarlos en el reporte «Métricas web principales» de Search Console.

Por qué pasa: la página se queda en blanco hasta que baja y arranca todo el programa del sitio (684 KB, 213 KB comprimido). Ese paquete incluye el panel de administración, que ningún cliente usa. Además se bajan 3 familias de letra (13 archivos) y la misma foto para celular y computadora (corrección: mide 1024 × 1024 px y pesa 86 KB; el código la declaraba de 1920 px).

Otros dos detalles: el texto del encabezado entra con una animación de un segundo, y en los artículos el contenido brinca al cargar (0.15 a 1.0 en la medida de Google; lo bueno es 0.1 o menos).

![Así se ve la portada durante el primer segundo](propuesta-diseno/02-portada-celular-animacion-entrada.jpg)

**8. Enlaces chicos para el dedo.**
En la portada hay 26 enlaces o botones de menos de 44 px de alto. Los del pie de página (las 12 ciudades) miden 16 px, y los botones «Agendar Cita» de los precios, 37 px.

**9. Las ciudades son cortas en confianza.**
Tienen precios, zonas y preguntas, pero no fotos, ni reseñas, ni «cómo trabajamos».

**10. Artículos del blog.**
Bien de lectura. Tres detalles: la imagen de portada repite el título que está justo arriba y ocupa media pantalla, la franja naranja de la ciudad sale cortada («Lavado de tinacos y cisternas en Qu…») y las tablas de tres columnas quedan apretadas en celular.

![Artículo en celular](propuesta-diseno/12-articulo-celular-inicio.jpg)

Más capturas en [`docs/propuesta-diseno/`](propuesta-diseno/), incluidas las de computadora (15 a 19).

---

## B. Tendencias: cuáles aplican y cuáles no

Nota sobre los datos: casi todos los estudios son de Estados Unidos o de empresas que venden mensajería o pruebas. Sirven para saber la dirección, no la cantidad exacta. No encontré estudios serios sobre reserva en línea, sellos de confianza, fotos reales o video para servicios del hogar; donde propongo algo de eso, es para probarlo y medir.

### Las que aplican

| Tendencia | Qué dice el dato | Fuente |
|---|---|---|
| **Reseñas a la vista** | 97% lee reseñas de negocios locales; 68% sólo contrata con 4 estrellas o más; 74% sólo toma en cuenta reseñas de los últimos 3 meses; 47% no contrata con menos de 20 reseñas. Encuesta a 1,002 adultos en EE. UU., 2026. | [BrightLocal](https://www.brightlocal.com/research/local-consumer-review-survey/) |
| **WhatsApp como canal principal** | 67% de consumidores en México se siente cómodo tratando con negocios por mensajería (BCG con Meta); Meta habla de hasta 75% que lo prefiere. Son datos del dueño de WhatsApp. | [Expansión](https://expansion.mx/tecnologia/2025/03/11/tu-proxima-compra-sera-por-whatsapp), [Milenio](https://amp.milenio.com/negocios/meta-75-de-usuarios-prefiere-hablar-con-empresas-via-apps-mensajeria) |
| **Botón fijo en celular** | Pruebas con +9% a +25% de conversión. Son de tiendas en línea, no de servicios, pero todas apuntan igual. Ya lo tienes. | [Zipify](https://zipify.com/mobile-sticky-button-split-test-results/), [VWO](https://vwo.com/success-stories/udigital), [Conversion Rate Experts](https://conversion-rate-experts.com/sticky-cta-win-report/) |
| **Precio visible** | En una prueba (puertas de garaje), mostrar precios bajó un poco las solicitudes (2.4% a 2.1%) pero casi duplicó las citas que sí se cumplen (31% a 58%). Menos curiosos, más clientes. Encaja con tu precio premium. Es dato de un blog, no de un estudio. | [Optymizer](https://optymizer.com/blog/conversion-optimization-garage-door-websites) |
| **Formularios cortos** | En 40,000 páginas, lo que más baja la conversión son las cajas de texto largo, no el número de campos. Con 1 campo convierte 18%, con 4 casi 10%. | [HubSpot](https://blog.hubspot.com/blog/tabid/6307/bid/6746/Which-Types-of-Form-Fields-Lower-Landing-Page-Conversions.aspx), [NP Digital](https://neilpatel.com/marketing-stats/conversion-rate-by-form-fields/) |
| **Velocidad** | Pasar de 1 a 3 segundos de carga en celular sube 32% la probabilidad de que la persona se vaya. Estudio de Google de 2016, viejo pero sigue siendo la referencia. Metas de Google: lo principal en 2.5 s, sin brincos (0.1 o menos). | [Google](https://www.thinkwithgoogle.com/_qs/documents/39/mobile-page-speed-load-time.pdf), [web.dev](https://web.dev/articles/vitals) |
| **Garantía concreta** | Sin estudio; es lo que mejor hace el competidor más fuerte. Rotoplas: «si en 30 días el agua sale turbia o con olor, regresamos sin costo». | [Rotoplas](https://rotoplas.com.mx/servicios-lavado/) |

### Qué hacen los competidores

| Sitio | Precio | Reseñas | Garantía | Lo rescatable |
|---|---|---|---|---|
| [Aquatin](https://www.aquatin.mx/) (CDMX y varias) | Sólo una promo ya vencida | No | No | Botón de WhatsApp arriba |
| [lavadodecisternasencdmx.com.mx](https://lavadodecisternasencdmx.com.mx/) | «Desde» $700 tinaco, $1,900 cisterna | No | «30 días», sin condiciones | Garantía en el título |
| [Lucky Clean](https://luckyclean.com.mx/lavado-de-cisternas-y-tinacos-en-toluca-de-lerdo/) (CDMX, Edomex) | No | Sí: 201 de Google | No | El único que enseña sus reseñas |
| [Tecno Clean](https://tecnoclean.com.mx/about-us/empresa-de-limpieza-de-confianza-en-santiago-de-queretaro-6322919) (Querétaro) | No | No | No | Nada; ni WhatsApp tiene |
| [LavaTic](https://lavadetic.com/) (CDMX) | No | No | Vaga | Entrega certificado de limpieza por escrito |
| [Rotoplas](https://rotoplas.com.mx/servicios-lavado/) (CDMX, Zapopan) | No | No | 30 días, regresan sin costo | La garantía más clara |

Conclusión: casi todos usan WhatsApp como botón principal y casi ninguno enseña precio claro, reseñas, fotos de antes y después o una garantía con condiciones. Ahí está el espacio para verte distinto: **precio a la vista, calificación de Google, fotos reales y garantía concreta, todo en la primera pantalla.**

### Las que NO valen la pena aquí

- **Chatbot con inteligencia artificial.** Ya contestas por WhatsApp en minutos; un robot en medio sólo estorba.
- **Calendario de reservas en línea.** No hay datos que lo respalden en este giro, y tu agenda depende de rutas y técnicos. Basta con que el mensaje de WhatsApp pregunte el día preferido.
- **Animaciones, efectos al bajar, vidrio esmerilado, video de fondo.** Hacen la página más lenta y no dan confianza. De hecho propongo quitar la animación de entrada.
- **Carruseles que se mueven solos.** La gente los ignora ([Baymard](https://baymard.com/research-articles/homepage-carousel)). El de reseñas conviene cambiarlo por una lista.
- **Ventanas emergentes** («¡Espera, 10% de descuento!»). Google castiga las que tapan el contenido en celular, y no van con un precio premium.
- **Modo oscuro o rediseño completo de marca.** El azul y el dinosaurio funcionan; no es ahí donde se pierden clientes.

---

## C. Mejoras, en orden de prioridad

Esfuerzo: **chico** = horas, **medio** = uno a tres días, **grande** = una semana o más.

| # | Mejora | Impacto | Esfuerzo |
|---|---|---|---|
| 1 | Arreglar lo que estorba en celular | Ventas | Chico |
| 2 | Primera pantalla con precio, calificación y foto | Ventas, confianza | Medio |
| 3 | Que aparezca rápido con datos móviles | Ventas, SEO, velocidad | Medio |
| 4 | Un solo botón principal, verde y legible | Ventas | Chico |
| 5 | Fotos reales | Confianza | Medio |
| 6 | Reseñas reales de Google | Confianza | Medio |
| 7 | Subir los precios en la portada | Ventas | Chico |
| 8 | Garantía concreta y visible | Confianza | Chico |
| 9 | Cotizador de dos toques hacia WhatsApp | Ventas | Medio |
| 10 | Ciudades más completas | Confianza, SEO | Medio |
| 11 | Del artículo al servicio | Ventas, velocidad | Medio |
| 12 | Botones y enlaces fáciles de tocar | Ventas, accesibilidad | Chico |
| 13 | Saber qué botón vende | Decidir mejor | Chico |

### 1. Arreglar lo que estorba en celular
- **Qué es:** que el menú quepa siempre (nombre de ciudad recortado con «…», logo más chico), que el botón final de las ciudades no se corte, quitar el círculo flotante de WhatsApp en celular (ya está la barra), guardar el logo de Google en el sitio y ajustar el correo.
- **Por qué:** medido en el sitio: menú fuera de pantalla en 10 de 12 ciudades y botón cortado en 11. Son las páginas de los anuncios de Meta.
- **Impacto:** ventas. Hoy quien llega a Toluca o Cancún no puede abrir el menú para ver precios o zonas.
- **Esfuerzo:** chico.
- **Archivos:** `client/src/components/sections/Navbar.tsx`, `CitySelector.tsx`, `WhatsAppButton.tsx`, `Reviews.tsx`, `TrustBadge.tsx`, `Contact.tsx`; `client/src/pages/CityPage.tsx`.

### 2. Primera pantalla con precio, calificación y foto
- **Qué es:** que al abrir la página en celular se vea, sin bajar: título, calificación de Google, los tres precios, el botón de WhatsApp y una foto real. Hay un boceto en [`maqueta-primera-pantalla.html`](propuesta-diseno/maqueta-primera-pantalla.html).

  ![Hoy contra la propuesta](propuesta-diseno/20-maqueta-hoy-vs-propuesta.jpg)
- **Por qué:** casi ningún competidor enseña precio ni reseñas; BrightLocal: 68% sólo contrata con 4 estrellas o más. Mostrar precio filtra curiosos y sube las citas cumplidas.
- **Impacto:** ventas y confianza.
- **Esfuerzo:** medio.
- **Archivos:** `client/src/pages/CityPage.tsx` (las 12 ciudades, sin restricción).
- ⚠️ **Portada:** aplicar lo mismo ahí agrega la línea de calificación y los precios al encabezado. No cambia el título ni el texto que ya está, pero sí suma texto a la primera pantalla. Sólo con tu visto bueno; `client/src/components/sections/HeroClassic.tsx`. Sin tocar textos, en la portada se puede acortar la foto de agua para que asome la siguiente sección.

### 3. Que aparezca rápido con datos móviles
- **Qué es:** cuatro ajustes que el visitante no nota, salvo que todo carga antes: sacar el panel de administración del paquete que bajan los clientes, dejar 2 familias de letra en vez de 3 y servirlas desde el sitio, mandar al celular una foto de encabezado más chica y quitar la animación de entrada. Segunda etapa: que el servidor mande la página ya dibujada en lugar de en blanco (hoy ya manda el texto para Google, pero oculto).
- **Por qué:** con datos lentos el primer contenido tarda 6.5 a 16.6 s en la simulación; Google: de 1 a 3 s sube 32% la gente que se va. Cada clic de anuncio que se va antes de ver algo es dinero tirado.
- **Impacto:** ventas, SEO y velocidad.
- **Esfuerzo:** medio la primera etapa; grande la segunda.
- **Archivos:** `client/src/App.tsx`, `client/index.html`, `vite.config.ts`, `client/src/index.css`, `HeroClassic.tsx`, `CityPage.tsx`; segunda etapa `api/page.ts` y `client/src/main.tsx`.
- **Cuidado:** no tocar los datos estructurados ni el contenido que ya entrega `api/page.ts`.

### 4. Un solo botón principal, verde y legible
- **Qué es:** que el botón de WhatsApp sea siempre verde, con letra oscura o un verde más profundo para que se lea al sol. El naranja queda para adornos (etiquetas, «Más popular»), no para botones con letra blanca.
- **Por qué:** contraste medido de 2.2 y 2.0 a 1; lo mínimo recomendado es 4.5 a 1, o 3 a 1 en letra grande ([W3C](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)).
- **Impacto:** ventas (más toques al botón) y accesibilidad.
- **Esfuerzo:** chico.
- **Archivos:** `client/src/index.css`, `HeroClassic.tsx`, `Pricing.tsx`, `MobileActionFooter.tsx`, `Navbar.tsx`, `CityPage.tsx`. En la portada es sólo color; no cambia ningún texto.

### 5. Fotos reales
- **Qué es:** cambiar las ilustraciones por fotos tuyas: técnico con uniforme lavando, la camioneta, el equipo, y dos o tres pares de antes y después (el lodo vende solo).
- **Por qué:** ningún competidor revisado enseña antes y después. No hay estudio que lo mida en este giro; lo propongo como apuesta razonable y se mide con la mejora 13.
- **Impacto:** confianza.
- **Esfuerzo:** medio. El código es chico; lo que se necesita es que mandes de 10 a 15 fotos (horizontales y con buena luz).
- **Archivos:** `attached_assets/`, `Services.tsx`, `HeroClassic.tsx`, `CityPage.tsx`.
- En la portada cambia imágenes, no textos.

### 6. Reseñas reales de Google
- **Qué es:** mostrar reseñas copiadas tal cual de tu perfil de Google, con nombre, fecha real y enlace; número exacto de reseñas; en lista (dos a la vista en celular) en vez de carrusel; y agregarlas a las ciudades.
- **Por qué:** BrightLocal: 74% sólo cuenta reseñas de los últimos 3 meses, y las fechas de hoy nunca cambian. Lucky Clean es el único competidor que lo hace.
- **Impacto:** confianza. De paso, con reseñas verificables se podría valorar marcar las estrellas para Google, que hoy a propósito no se marcan.
- **Esfuerzo:** medio.
- **Archivos:** `Reviews.tsx`, `TrustBadge.tsx`, `CityPage.tsx`.
- ⚠️ **Portada:** sustituye los cinco textos de reseñas por los reales. Es cambio de contenido; requiere tu visto bueno.

### 7. Subir los precios en la portada
- **Qué es:** sólo cambiar el orden de las secciones: Encabezado → Reseñas → **Precios** → Servicios → Zonas → Preguntas → Contacto. Y en celular, tarjetas más compactas con el Paquete Dúo primero.
- **Por qué:** hoy el precio está en la pantalla 6 de 12.
- **Impacto:** ventas.
- **Esfuerzo:** chico.
- **Archivos:** `client/src/pages/Home.tsx`, `Pricing.tsx`.
- No cambia ningún texto, sólo el orden. Hay que cuidar que el orden que ve Google en `api/page.ts` siga coincidiendo.

### 8. Garantía concreta y visible
- **Qué es:** pasar de «Garantía de agua pura» a una promesa con plazo y condición, la que tú decidas. Ejemplo: «Si en 30 días el agua sale turbia, regresamos sin costo». Junto al precio y en el encabezado.
- **Por qué:** es lo mejor que hace Rotoplas; el resto de los competidores promete «garantía» sin decir cuál. Sostiene el precio premium.
- **Impacto:** confianza.
- **Esfuerzo:** chico de código. La decisión es tuya: qué prometes y por cuánto tiempo.
- **Archivos:** `Pricing.tsx`, `CityPage.tsx`, `shared/terminos.ts`.
- ⚠️ Toca textos en todas las páginas, incluida la portada.

### 9. Cotizador de dos toques hacia WhatsApp
- **Qué es:** tres botones grandes (Tinaco, Cisterna, Los dos), aparece el precio, y un botón «Agendar por WhatsApp» que abre el chat con el mensaje ya escrito: servicio, ciudad, colonia y día preferido. Ya existe una tarjeta así en el código que no se usa. En el formulario de contacto, dejar nombre y teléfono y volver opcional la caja de mensaje.
- **Por qué:** HubSpot: las cajas de texto largo son lo que más baja la conversión. Y a ti te llega el cliente con los datos listos.
- **Impacto:** ventas y menos ida y vuelta en el chat.
- **Esfuerzo:** medio.
- **Archivos:** `QuickQuoteCard.tsx`, `Contact.tsx`, `CityPage.tsx`.
- **Nota:** el sitio ya probó una portada con cotizador contra la actual. Antes de decidir conviene ver cómo salió esa prueba; yo empezaría por las ciudades.

### 10. Ciudades más completas
- **Qué es:** agregar a cada ciudad «cómo trabajamos» en 4 pasos (ya existe la sección y no se usa), reseñas y una o dos fotos.
- **Por qué:** hoy sólo tienen precios, zonas y preguntas. Quien llega de un anuncio no ha visto nada más del sitio.
- **Impacto:** confianza y SEO local.
- **Esfuerzo:** medio.
- **Archivos:** `CityPage.tsx`, `Process.tsx`, `shared/cities.ts`.

### 11. Del artículo al servicio (sin tocar los anuncios)
- **Qué es:** en celular, que la imagen de portada del artículo no repita el título y sea menos alta; que la franja naranja de la ciudad no se corte; apartar el espacio de cada anuncio para que el texto no brinque cuando carga; y tablas que se puedan deslizar de lado.
- **Por qué:** el contenido brinca 0.15 a 1.0 (lo bueno es 0.1 o menos), y eso Google lo mide. El artículo ya tiene su tarjeta de servicio con precio; sólo hay que facilitar el camino.
- **Impacto:** ventas desde el blog, velocidad y SEO. Los anuncios se quedan todos.
- **Esfuerzo:** medio.
- **Archivos:** `client/src/pages/BlogPost.tsx`, `client/src/components/blog/AdSenseBanner.tsx`, `ServiceCta.tsx`, `client/src/components/CitySuggestion.tsx`.

### 12. Botones y enlaces fáciles de tocar
- **Qué es:** que todo lo que se toca mida al menos 44 px de alto: la lista de ciudades del pie, los botones «Agendar Cita» y los enlaces de términos.
- **Por qué:** hay 26 por debajo de esa medida en la portada; es el mínimo cómodo para el dedo ([W3C](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html)).
- **Impacto:** ventas y accesibilidad.
- **Esfuerzo:** chico.
- **Archivos:** `Footer.tsx`, `Pricing.tsx`, `CityPage.tsx`.

### 13. Saber qué botón vende
- **Qué es:** el sitio ya registra cada toque a WhatsApp y a llamar. Falta anotar desde qué botón salió (encabezado, barra de abajo, tarjeta de precio, artículo) para comparar antes y después de cada cambio.
- **Por qué:** los datos de los estudios son de otros países y giros; lo único que vale al final es lo que pase en tu sitio.
- **Impacto:** decidir con números qué mejoras se quedan.
- **Esfuerzo:** chico.
- **Archivos:** `client/src/lib/medicion.ts` y los botones de cada sección.

---

## D. Las 3 que haría primero

1. **Mejora 1: arreglar lo que estorba en celular.** Es cosa de horas, no toca ningún texto y hoy está fallando justo en las páginas donde caen los anuncios. Junto con ella haría la **4 (botón verde y legible)** y la **12 (tamaño de toque)**, porque son los mismos archivos.
2. **Mejora 2: primera pantalla con precio y calificación en las 12 ciudades.** Es donde está la diferencia con la competencia. En la portada, sólo si lo apruebas.
3. **Mejora 3, primera etapa: que aparezca rápido con datos móviles.** Cada visitante de anuncio que se va antes de ver la página ya se pagó.

Mientras tanto, lo único que necesito de ti para seguir con la 5 y la 6: **de 10 a 15 fotos reales** (equipo, camioneta, antes y después) y confirmar **cuántas reseñas y qué calificación tiene hoy tu perfil de Google**. Y para la 8, decidir **qué garantía quieres prometer**.

---

## Cómo se midió

- Capturas y medidas tomadas del sitio publicado el 5 de diciembre de 2026, con Chrome en modo celular (375 × 812) y computadora (1366 × 800).
- Velocidad: una pasada con conexión rápida y otra simulando celular modesto con datos lentos (1.6 Mbps, 150 ms de espera, procesador 4 veces más lento). Son pruebas de laboratorio; varían de una pasada a otra y no sustituyen los datos reales de Search Console.
- Los seis sitios de competidores se abrieron uno por uno. No salieron negocios propios de Monterrey, Puebla ni Cancún en la búsqueda (sólo directorios), así que la muestra es sobre todo de CDMX, con uno de Querétaro y uno de Toluca.
- No verifiqué el «4.9» ni el «más de 150 opiniones» contra tu perfil de Google.
