# Precios que cobran los proveedores de lavado de tinacos y cisternas

Consulta: **29 de noviembre de 2026**. Sólo precios publicados o contados por clientes en reseñas; no se llamó ni escribió a nadie.
El detalle por negocio (precio, qué incluye, cita textual, enlace y fecha) está en `precios-proveedores.xlsx`.

## En corto

- De **193 negocios de `maps.tsv`** en las 13 ciudades, **16** tienen algún precio público (8%). Contando los de la búsqueda web anterior: 24 de 395.
- **Sólo CDMX y Estado de México tienen datos suficientes** para opinar con cierta confianza; Querétaro da una referencia buena. En el resto hay 0, 1 o 2 datos.
- Contra lo publicado, nuestro **tinaco ($1,050) está caro**, nuestra **cisterna ($1,350) está barata** en CDMX/Edomex y en línea en Querétaro, y el **paquete ($2,200)** está en línea o algo arriba.

## Nuestros precios (lavadotinacos.com)

| Servicio | MonsterCo | Si la comisión es 30%, al proveedor le quedan |
|---|---|---|
| Tinaco hasta 1,100 L | $1,050 | $735 |
| Cisterna hasta 5,000 L | $1,350 | $945 |
| Paquete tinaco + cisterna | $2,200 | $1,540 |

Iguales en las 13 ciudades, casa habitación, hasta 15 km del centro; incluyen vaciado, retiro de lodos, lavado y desinfección; cargo de visita $300 sólo si se cancela en camino o no se puede trabajar. Fuentes: `client/src/pages/CityPage.tsx`, `client/src/pages/Terminos.tsx`, `shared/terminos.ts`. El 30% es la comisión por omisión de `operacion/shared/precios.ts` (cada proveedor puede tener otra, incluso cero).

## Cómo leer las cifras

- Formato de las tablas: **negocios · mínimo a máximo · mediana**. Un valor por negocio (su precio de casa más bajo).
- «Nuestros» = negocios de nuestras listas. «Con mercado» suma otros que anuncian precio en esa ciudad.
- «Tinaco 1,100 L (casa)»: precio de 1,100 L o, si no dicen capacidad, su precio general de tinaco. «Cisterna 5,000 L (casa)»: el escalón más chico que cubre 5,000 L (a veces es de 8,000 a 20,000 L) o su precio general de cisterna.
- No se cuentan: tarifas de condominio, negocio o volumen; datos viejos (2017-2024, sitios caducados); cifras vistas sólo en el resumen de un buscador; la promo de Aquatin fuera de CDMX. En el Excel aparecen marcadas.
- Los precios «más IVA» se usan sin sumar el IVA (con IVA son 16% más). Muchos son «desde», así que el cobro real puede ser mayor.

## Cobertura por ciudad

| Ciudad | maps.tsv: con precio / total | Todas las listas: con precio / total | Sin revisar (fuera de maps.tsv) | Otros del mercado con precio |
|---|---|---|---|---|
| Querétaro | 3 / 11 | 4 / 20 | 0 | 0 |
| CDMX | 3 / 22 | 3 / 60 | 9 | 8 |
| Edomex | 5 / 22 | 10 / 64 | 16 | 2 |
| Toluca | 1 / 14 | 1 / 23 | 0 | 3 |
| Guadalajara | 1 / 18 | 1 / 28 | 0 | 1 |
| León | 1 / 11 | 1 / 11 | 0 | 0 |
| Aguascalientes | 0 / 15 | 0 / 17 | 1 | 0 |
| Monterrey | 0 / 20 | 0 / 28 | 0 | 1 |
| San Luis Potosí | 0 / 13 | 0 / 28 | 1 | 0 |
| Puebla | 1 / 16 | 1 / 41 | 9 | 1 |
| Cuernavaca | 1 / 11 | 1 / 20 | 0 | 1 |
| Mérida | 0 / 10 | 2 / 31 | 3 | 1 |
| Cancún | 0 / 10 | 0 / 24 | 2 | 2 |
| **Total** | **16 / 193** | **24 / 395** | **41** | **20** |

«Con precio» incluye datos que luego no entran a la comparación (viejos, de otro servicio o sin capacidad clara). Algunas empresas aparecen en más de una ciudad.

## Por ciudad

### Querétaro

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | 2 · $499 a $799 · **$649** | 2 · $499 a $799 · **$649** | $1,050 | 62% arriba |
| Cisterna 5,000 L (casa) | 1 · $1,250 | 1 · $1,250 | $1,350 | 8% arriba (1 solo dato) |
| Tinaco + cisterna | — | — | $2,200 | sin dato |
| Cisterna 10,000 L (tope publicado 8–12 mil) | 1 · $1,550 | 1 · $1,550 | no publicamos | — |

Datos que sostienen la comparación:

- [Lavado Cisternas y Tinacos Querétaro Top Clean Profesional](https://lavadodecisternasytinacosqrotopclean.my.canva.site/): tinaco $799; cisterna $1,250 (5,000 L)
- [Plomeros en Querétaro](https://plomerosenqueretaro.com/limpieza-de-tinacos-queretaro/): tinaco desde $499

**Tinaco: arriba. Cisterna y paquete: en línea.** El único proveedor local con lista completa y vigente (Top Clean Profesional, 78 reseñas) cobra $799 tinaco y $1,250 cisterna de 5,000 L; sumados dan $2,049 contra nuestro paquete de $2,200. El $499 es de un sitio plantilla sin teléfono. Tecno Clean anuncia «desde $490» sin decir capacidad. Top Clean Querétaro (marcado cerrado temporalmente, precios 2023-2024) pedía $699 y $950; no se cuenta.

### CDMX

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | 2 · $500 a $3,300 · **$1,900** | 5 · $500 a $3,300 · **$700** | $1,050 | 50% arriba |
| Cisterna 5,000 L (casa) | 2 · $1,500 a $3,900 · **$2,700** | 5 · $1,500 a $3,900 · **$1,900** | $1,350 | 29% abajo |
| Tinaco + cisterna | 2 · $1,650 a $6,500 · **$4,075** | 5 · $1,650 a $6,500 · **$1,800** | $2,200 | 22% arriba |
| Tinaco 450/600 L | 1 · $300 | 1 · $300 | no publicamos | — |
| Cisterna 10,000 L (tope publicado 8–12 mil) | 2 · $1,500 a $3,900 · **$2,700** | 2 · $1,500 a $3,900 · **$2,700** | no publicamos | — |

Datos que sostienen la comparación:

- [Clean Center México](https://lavado-de-cisternas.com/precios-de-lavado-de-cisternas-y-tinacos/) (mercado): tinaco $750 + IVA (1,100 L); cisterna $2,500 + IVA (20,000 L); ambos $1,750 + IVA [cisterna hasta 15,000 L]
- [Clean Clean Yo Limpio](https://cleancleanyolimpio.com.mx/) (mercado): ambos desde $1,800 + IVA
- [Lavado de Cisternas y Tinacos México, S.A. de C.V.](https://lavadodecisternasencdmx.com.mx/) (mercado): tinaco desde $700; cisterna desde $1,900
- [Lavado de cisternas y tinacos Mx](https://lavadodecisternasmx.com/): tinaco $500 (1,100 L); cisterna $1,500 (10,000 L)
- [Lavado de tinacos y cisternas CDMX DF Lavatinacos](https://www.aquatin.mx/): ambos $1,650
- [Limpieza Profunda](https://limpiezaprofunda.mx/lavado-de-cisternas-tinacos/) (mercado): tinaco desde $700 + IVA (1,100 L); cisterna desde $1,600 + IVA (15,000 L); ambos desde $2,000 + IVA [cisterna hasta 10,000 L]
- [Lucky Clean, lavado de cisternas y tinacos](https://luckyclean.com.mx/precios-de-lavado-de-cisternas-y-tinacos-en-cdmx-y-estado-de-mexico/): tinaco $3,300 + IVA (1,100 L); cisterna $3,900 + IVA (8,000 L); ambos $6,500 + IVA

**Tinaco: arriba. Cisterna: abajo. Paquete: arriba.** Es de las pocas plazas con varias referencias. Ojo: varias cisternas son tarifas de 8,000 a 20,000 L (su escalón más chico) y varias son «más IVA». Lucky Clean ($3,300 tinaco, $3,900 cisterna, + IVA) es el extremo caro. El paquete de $1,650 de Aquatin es promoción de noviembre y vence el 30 nov 2026. Una nota de ADN40 con tarifa de Rotoplas (2024: tinaco $699, cisterna 5,000 L $1,550) apunta en el mismo sentido y no se cuenta por vieja.

### Edomex

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | 4 · $400 a $3,300 · **$725** | 4 · $400 a $3,300 · **$725** | $1,050 | 45% arriba |
| Cisterna 5,000 L (casa) | 3 · $1,600 a $3,900 · **$2,500** | 3 · $1,600 a $3,900 · **$2,500** | $1,350 | 46% abajo |
| Tinaco + cisterna | 6 · $1,300 a $6,500 · **$2,200** | 6 · $1,300 a $6,500 · **$2,200** | $2,200 | igual |
| Cisterna 10,000 L (tope publicado 8–12 mil) | 1 · $3,900 | 1 · $3,900 | no publicamos | — |

Datos que sostienen la comparación:

- [CISTEL](https://www.lavadodecisternashoymismo.com/lavado-de-cisternas-en-naucalpan/): ambos $2,400
- [Clean Center México](https://lavado-de-cisternas.com/precios-de-lavado-de-cisternas-y-tinacos/): tinaco $750 + IVA (1,100 L); cisterna $2,500 + IVA (20,000 L); ambos $1,750 + IVA [cisterna hasta 15,000 L]
- [Kargiclean](https://sites.google.com/view/wwwkargicleancom): tinaco desde $400
- [Laprocist](https://lavamoscisternasytinacos.com/): ambos desde $2,500
- [Lavado y desinfección de cisternas y tinacos](https://www.google.com/maps/place/?q=place_id:ChIJkTaLZ3If0oURU8_L09GWUQY): ambos $1,300
- [Limpieza Profunda](https://limpiezaprofunda.mx/lavado-de-cisternas-tinacos/): tinaco desde $700 + IVA (1,100 L); cisterna desde $1,600 + IVA (15,000 L); ambos desde $2,000 + IVA [cisterna hasta 10,000 L]
- [Lucky Clean](https://luckyclean.com.mx/precios-de-lavado-de-cisternas-y-tinacos-en-cdmx-y-estado-de-mexico/): tinaco $3,300 + IVA (1,100 L); cisterna $3,900 + IVA (8,000 L); ambos $6,500 + IVA

**Tinaco: arriba. Cisterna: abajo. Paquete: en línea.** Es la ciudad con más proveedores nuestros que publican. Hay dos mundos: económicos (tinaco $400, paquete $1,300) y formales (paquete $1,750 a $2,500). La Cubeta Azul enlaza la misma página que Kargiclean y cuenta una sola vez.

### Toluca

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | — | 3 · $700 a $3,300 · **$750** | $1,050 | 40% arriba |
| Cisterna 5,000 L (casa) | — | 3 · $1,600 a $3,900 · **$2,500** | $1,350 | 46% abajo |
| Tinaco + cisterna | — | 3 · $1,750 a $6,500 · **$2,000** | $2,200 | 10% arriba |
| Cisterna 10,000 L (tope publicado 8–12 mil) | — | 1 · $3,900 | no publicamos | — |

Datos que sostienen la comparación:

- [Limpieza Profunda](https://limpiezaprofunda.mx/lavado-de-cisternas-tinacos/) (mercado): tinaco desde $700 + IVA (1,100 L); cisterna desde $1,600 + IVA (15,000 L); ambos desde $2,000 + IVA
- [Lucky Clean](https://luckyclean.com.mx/precios-de-lavado-de-cisternas-y-tinacos-en-cdmx-y-estado-de-mexico/) (mercado): tinaco $3,300 + IVA (1,100 L); cisterna $3,900 + IVA (8,000 L); ambos $6,500 a $7,200 + IVA
- [lavado-de-cisternas.com](https://lavado-de-cisternas.com/precios-de-lavado-de-cisternas-y-tinacos/) (mercado): tinaco $750 + IVA (1,100 L); cisterna $2,500 + IVA (20,000 L); ambos $1,750 + IVA

**No concluir.** Las tres referencias comparables son empresas de CDMX que dicen cubrir Toluca. El único precio local (cisterna + tinaco $1,200) está en un sitio con la prueba vencida.

### Guadalajara

**No concluir.** No hay precio claro de tinaco ni cisterna. Referencias sueltas: un cliente de Ecoclean marcó $1,000-1,500 (no dice qué servicio) y una plomería publica «desde $800» por mantenimiento de tinaco.

### León

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | — | — | $1,050 | sin dato |
| Cisterna 5,000 L (casa) | — | — | $1,350 | sin dato |
| Tinaco + cisterna | 1 · $500 | 1 · $500 | $2,200 | 340% arriba (1 solo dato) |

Datos que sostienen la comparación:

- [Servilym](https://www.servilym.com.mx/precios/): ambos desde $500

**Posiblemente arriba, con un solo dato.** Servilym publica aljibe + tinaco «desde $500», sin litros; su propia página dice que el precio varía. No alcanza para mover precios.

### Aguascalientes

**Sin dato.** Ningún negocio revisado publica precio.

### Monterrey

**Sin dato.** Sólo una nota de 2022 con tarifa de Rotoplas (cisterna desde $1,550), que hoy el sitio de Rotoplas limita a CDMX.

### San Luis Potosí

**Sin dato.** Ningún negocio revisado publica precio.

### Puebla

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | — | 1 · $450 | $1,050 | 133% arriba (1 solo dato) |
| Cisterna 5,000 L (casa) | 1 · $1,800 | 2 · $600 a $1,800 · **$1,200** | $1,350 | 12% arriba |
| Tinaco + cisterna | — | 1 · $750 | $2,200 | 193% arriba (1 solo dato) |
| Cisterna 10,000 L (tope publicado 8–12 mil) | — | 1 · $600 | no publicamos | — |

Datos que sostienen la comparación:

- [EMG Puebla](https://sites.google.com/view/lavadodecisternasemg-puebla/inicio) (mercado): tinaco $450 (1,100 L); cisterna $600 (10,000 L); ambos $750
- [Lavacisternas de agua Palacios](https://www.google.com/maps/place/?q=place_id:ChIJbwa6KqvHz4URafk3ovkUOYg): cisterna $1,800 (5,000 L) [reseña]

**No concluir: los datos se contradicen.** Un cliente de Lavacisternas Palacios pagó $1,800 por cisterna de 5,000 L (reseña de hace un año), mientras EMG Puebla anuncia, sin fecha, tinaco $450, cisterna hasta 10,000 L $600 y ambos $750. Si EMG fuera lo común, estaríamos muy arriba.

### Cuernavaca

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | — | 1 · $700 | $1,050 | 50% arriba (1 solo dato) |
| Cisterna 5,000 L (casa) | — | 1 · $1,600 | $1,350 | 16% abajo (1 solo dato) |
| Tinaco + cisterna | 1 · $1,500 | 2 · $1,500 a $2,000 · **$1,750** | $2,200 | 26% arriba |

Datos que sostienen la comparación:

- [Limpieza Profunda](https://limpiezaprofunda.mx/lavado-de-cisternas-tinacos/) (mercado): tinaco desde $700 + IVA (1,100 L); cisterna desde $1,600 + IVA (15,000 L); ambos desde $2,000 + IVA
- [Tanco](https://www.google.com/maps/place/?q=place_id:ChIJn5V51TzfzYUR-j0zTjpi7QI): ambos $1,500 a $2,000 [reseña]

**Paquete: arriba, con pocos datos.** Un cliente de Tanco pagó entre $1,500 y $2,000 por cisterna y tinaco; la otra referencia es una empresa de CDMX.

### Mérida

| Servicio | Nuestros | Con mercado | MonsterCo | Nosotros vs. mediana |
|---|---|---|---|---|
| Tinaco 1,100 L (casa) | 1 · $450 | 1 · $450 | $1,050 | 133% arriba (1 solo dato) |
| Cisterna 5,000 L (casa) | — | — | $1,350 | sin dato |
| Tinaco + cisterna | — | — | $2,200 | sin dato |

Datos que sostienen la comparación:

- [Multiservicios Alfa y Omega](https://multiservicios-alfa-y-omega.ueniweb.com/services/nuestros-servicios/limpieza-de-tinacos-23537148): tinaco $450

**Tinaco: probablemente muy arriba.** $450 de una ficha sin fecha; otras señales no contadas: $350 (2017) y $550-700 (resumen de búsqueda sin confirmar). Nada de cisterna.

### Cancún

**Sin dato utilizable.** Sólo $850 por «tubería y tinaco» (página vieja) y $700 sin confirmar.

## CDMX + Edomex + Toluca juntos

Son en buena parte las mismas empresas, así que conviene verlos como una sola plaza (cada página cuenta una vez).

| Servicio | Negocios | Mínimo | Mediana | Máximo | MonsterCo |
|---|---|---|---|---|---|
| Tinaco 1,100 L (casa) | 6 | $400 | $700 | $3,300 | $1,050 |
| Cisterna 5,000 L (casa) | 5 | $1,500 | $1,900 | $3,900 | $1,350 |
| Tinaco + cisterna | 8 | $1,300 | $1,900 | $6,500 | $2,200 |

## Las 13 ciudades juntas

Dominado por el centro del país; úsalo sólo como referencia general.

| Servicio | Negocios | Mínimo | Mediana | Máximo | MonsterCo |
|---|---|---|---|---|---|
| Tinaco 1,100 L (casa) | 10 | $400 | $600 | $3,300 | $1,050 |
| Cisterna 5,000 L (casa) | 8 | $600 | $1,700 | $3,900 | $1,350 |
| Tinaco + cisterna | 11 | $500 | $1,750 | $6,500 | $2,200 |

## Otras medidas, qué incluyen y cobro de visita

- **Tinaco 450/600 L:** un solo dato vigente, $300 (500 L) en CDMX. **Tinaco 2,500 L:** sólo un dato viejo ($1,500, 2024). **Cisterna 10,000 L:** de $600 (Puebla) a $3,900 + IVA (CDMX/Edomex, escalón de 8,000 L); en Querétaro $1,550.
- **Por m³ o litro:** casi nadie cobra así; sólo apareció $100 por m³ para cisternas industriales (Querétaro, dato viejo).
- **Desinfección:** de 24 filas de proveedores con precio, 17 dicen incluirla y 7 no lo aclaran. Ninguno la cobra aparte en lo revisado.
- **Visita o traslado:** la mayoría no lo dice. Lucky Clean cobra visita técnica en casa de $899, que descuenta si se contrata. Aquatin advierte cargo adicional si el tinaco está contaminado. Servilym y Limpieza Profunda anuncian cotización o visita sin costo en ciertos casos.

## Límites de la investigación

- Google Maps sin sesión sólo deja ver unas 3 reseñas por ficha y pide acceso para filtrar por precio; no se inició sesión.
- Mercado Libre pidió cuenta o respondió 403; varias páginas de Facebook y sitios web no abrieron. Varios negocios secundarios se revisaron sólo por encima.
- Los negocios «sin revisar» son de la búsqueda web anterior, no de `maps.tsv`.
- `maps.tsv` ya trae filas de ciudades nuevas (Morelia, Tijuana y otras): **no** se investigaron.

## Para Adair, en llano

**Tu tinaco a $1,050 está arriba de lo que se anuncia** donde hay datos: en CDMX y Edomex lo típico ronda $700-725, en Querétaro $500-800 y en Mérida y Puebla hay anuncios de $450. **Tu cisterna a $1,350 está abajo en CDMX y Edomex** (lo típico va de $1,900 a $2,500, aunque varias de esas tarifas son para cisternas más grandes y algunas llevan IVA aparte), **en línea en Querétaro** ($1,250) y sin poder juzgarse en Puebla ($600 contra $1,800). **El paquete a $2,200 está en línea en Edomex y Querétaro y arriba en CDMX** (alrededor de $1,800) y en Cuernavaca. En Guadalajara, Monterrey, León, Aguascalientes, San Luis Potosí, Toluca y Cancún **no hay datos suficientes**: ahí el precio hay que preguntarlo.

**Cuánto ofrecerle al proveedor** (esto es mi recomendación, no un dato):

| Servicio | Págale | Te queda | Comisión equivalente | Comentario |
|---|---|---|---|---|
| Tinaco | $735 | $315 | 30% | Bueno en CDMX/Edomex. En Querétaro puede pedir cerca de $800 (24%). |
| Cisterna | $1,150 a $1,250 | $100 a $200 | 7% a 15% | Con 30% le quedan $945: poco. En CDMX/Edomex hasta $1,350 completos puede parecerle bajo. |
| Paquete | $1,750 a $1,800 | $400 a $450 | 18% a 20% | Con 30% le quedan $1,540: menos de lo que suele cobrar solo. |

Es decir: **el 30% parejo es bueno en tinaco, poco atractivo en paquete y flojo en cisterna**. Si quieres sostener 30% en todo, en CDMX y Edomex habría que subir la cisterna (alrededor de $1,700 todavía quedaría por debajo de la mediana publicada y al proveedor le quedarían unos $1,190). Un proveedor puede aceptar menos que su precio directo porque tú le pones el cliente sin que gaste en anuncios, pero eso hay que comprobarlo: en cada llamada de reclutamiento pregunta «¿cuánto cobra tinaco de 1,100 L, cisterna de 5,000 L y los dos?» y anótalo en la columna Comentarios de `proveedores-por-ciudad.xlsx`. Con 3 a 5 respuestas por ciudad tendrás mejor base que con todo lo publicado.
