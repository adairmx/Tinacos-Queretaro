# Guía de formato para artículos del blog (Google y asistentes de IA)

Para quien escriba o cargue artículos nuevos en lavadotinacos.com (personas o sesiones de Claude).
El objetivo: que Google muestre el artículo con fecha, migas de pan y buena descripción, y que
ChatGPT, Perplexity, Gemini, Copilot o los AI Overviews de Google puedan citarlo tal cual.

El sitio ya se encarga solo de lo técnico (`api/page.ts` + `shared/seo.ts`): BlogPosting, migas de pan,
fecha, imagen, FAQPage y el texto completo en el HTML que leen los bots sin JavaScript. Lo único que
depende de ti es **cómo escribes el markdown**. Sigue esta plantilla.

## Plantilla

```markdown
Respuesta directa en 2 o 3 frases: qué es, cuánto cuesta o cuánto tarda, y qué hacer.
Debe entenderse sola, sin leer lo demás (es lo que copia una IA).

## ¿Pregunta que la gente busca tal cual?

Párrafo corto que responde primero y explica después.

## ¿Cuánto cuesta …? (si el tema tiene precio)

| Servicio | Precio | Qué incluye |
|---|---|---|
| Lavado de tinaco (hasta 1,100 L) | $1,050 MXN | … |
| Lavado de cisterna (hasta 5,000 L) | $1,350 MXN | … |
| Paquete Dúo | $2,200 MXN | … |

## Paso a paso

1. Primer paso.
2. Segundo paso.

## Preguntas frecuentes

### ¿Primera pregunta?

Respuesta en 1 a 3 frases.

### ¿Segunda pregunta?

Respuesta en 1 a 3 frases.
```

## Reglas

1. **Primer párrafo = la respuesta.** Nada de "En este artículo veremos…". Si alguien sólo lee
   ese párrafo, ya resolvió su duda. Incluye cifras concretas (pesos, litros, meses, horas).
2. **Subtítulos `##` en forma de pregunta**, con las palabras que la gente teclea
   ("¿Cada cuánto se lava un tinaco?", "¿Por qué sale el agua amarilla?"). Usa `###` para subtemas.
   No uses `#` dentro del texto: el título del artículo ya es el único `h1`.
3. **Tabla de precios o comparativa** cuando el tema lo permita (markdown con `|`; el sitio la dibuja
   como tabla y en celular se desliza de lado). Los precios deben ser los del sitio
   (`shared/seo.ts` → `PRECIOS`): tinaco $1,050, cisterna $1,350, Dúo $2,200 MXN, casa habitación a
   menos de 15 km del centro.
4. **Sección `## Preguntas frecuentes` al final**, cada pregunta como `### ¿…?` seguida de su
   respuesta en párrafo. Con ese formato exacto el sitio genera solo el FAQPage. De 3 a 6 preguntas
   que no repitan los subtítulos.
5. **Datos verificables y fuente cuando la haya** (COFEPRIS, NOM-127, el organismo de agua de la
   ciudad). No inventes estadísticas, testimonios ni calificaciones.
6. **Un tema por artículo y enlaces internos**: enlaza a la ciudad que corresponda (`/cdmx`,
   `/monterrey`…) o a otra guía del blog con texto descriptivo ("precio del lavado de cisterna en
   Monterrey"), no "clic aquí".
7. **Campos del artículo** al cargarlo:
   - `title`: la pregunta o promesa principal, ≤ 60 caracteres si se puede.
   - `excerpt`: 140–160 caracteres; es la meta descripción en Google. Que diga la respuesta, no que
     la anuncie.
   - `date`: formato `18 Nov 2026` (el sitio la convierte a fecha ISO para Google).
   - `image`: portada 1200×675 (16:9) en `/images/blog/<slug>.webp`, con el texto alternativo
     implícito en el título.
   - `category`: una de las que ya existen en el blog.
8. **No toques los anuncios.** AdSense se coloca solo entre bloques del texto (`splitArticle`);
   escribe párrafos de 2 a 4 frases y el reparto sale bien.

## Cómo comprobarlo

- Después de publicar, abre `https://lavadotinacos.com/blog/<slug>` y pégala en la
  [Prueba de resultados enriquecidos](https://search.google.com/test/rich-results): deben salir
  "Artículos" y "Rutas de exploración" sin errores.
- En PowerShell, lo que ve un bot sin JavaScript:

  ```powershell
  (Invoke-WebRequest -UseBasicParsing -UserAgent "GPTBot" "https://lavadotinacos.com/blog/<slug>").Content
  ```

  Debe aparecer el texto completo del artículo dentro de `<div id="contenido-sin-js">`.
