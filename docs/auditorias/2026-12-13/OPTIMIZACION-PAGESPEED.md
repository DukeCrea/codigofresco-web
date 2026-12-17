# Optimización adicional de PageSpeed — Código Fresco

Fecha: 13 de diciembre de 2026.

## Resultado técnico publicado

Commit `365c1bb54582ebfb3006bf89ff002efc2591a135`, desplegado en producción mediante `noe → principal → main`. Vercel confirmó estado READY y alias `codigofresco.com` en el despliegue `dpl_ETLgV2wXpgjooazhrPf5V7rY62qs`.

El informe aportado por el usuario era de las 22:25 y correspondía a una versión anterior. La nueva medición de las 23:20, antes de esta optimización adicional, ya confirmó **100 en rendimiento, accesibilidad, recomendaciones y SEO**, tanto en móvil como en escritorio. El contraste se había corregido en el despliegue anterior.

## Medición final en producción

Informe nuevo del 13 de diciembre de 2026 a las 23:26, posterior al despliegue:

| Categoría | Móvil | Escritorio |
|---|---:|---:|
| Rendimiento | 100 | 100 |
| Accesibilidad | 100 | 100 |
| Recomendaciones | 100 | 100 |
| SEO | 100 | 100 |
| Navegación con agentes | 3/3 | 3/3 |
| FCP | 1,1 s | 0,3 s |
| LCP | 1,1 s | 0,4 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |
| Speed Index | 1,6 s | 0,7 s |

**La advertencia de imágenes sobredimensionadas desapareció**. La oportunidad estimada de JavaScript sin usar bajó de 84 KiB a 49 KiB. Permanece el aviso de 14 KiB de compatibilidad heredada del framework. No hay datos de usuarios reales en este informe.

- Móvil: https://pagespeed.web.dev/analysis/https-codigofresco-com/4q0lgpz5avu6tgovppnxm4?form_factor=mobile
- Escritorio: https://pagespeed.web.dev/analysis/https-codigofresco-com/4q0lgpz5avu6tgovppnxm4?form_factor=desktop

La interfaz de PageSpeed tardó en iniciar la medición final y una espera devolvió `Wait timed out after 25000ms`; después de recargar se completó el informe. No se ocultó ni se confundió ese retraso del servicio con un fallo del sitio.

## Cambios

**Menos JavaScript en la carga inicial.** El selector de idioma importaba el índice del portafolio para obtener las equivalencias de rutas. Eso arrastraba contenido editorial completo al navegador. Se creó un mapa pequeño de slugs, compartido por los casos y el selector. El contenido permanece en el renderizado del servidor. Se conservan las mismas rutas, canonical, hreflang y etiquetas del selector.

Comparación reproducible de los scripts propios iniciales declarados en la portada, sin scripts `nomodule` ni terceros y comprimiendo ambos conjuntos con el mismo gzip:

| Medida | Antes | Producción optimizada |
|---|---:|---:|
| JavaScript comprimido con gzip | 215.812 bytes | 181.615 bytes |
| Reducción | — | **15,85 %** |

La comparación mide los archivos declarados en el HTML, no todos los posibles recursos tras navegar o aceptar analítica. La transferencia real puede variar según la compresión y el navegador.

**Imagen de mascota adecuada al espacio disponible.** Se añadieron variantes de 416 y 512 px al optimizador y se corrigió el atributo `sizes` de la mascota corporativa para móvil y tableta. Con ello deja de saltar de 384 a 640 px innecesariamente. Se conserva la imagen original, el formato WebP y la calidad 75.

| Variante corporativa comprobada | Antes | Después |
|---|---:|---:|
| Ancho del archivo | 640 px | 416 px |
| Peso WebP | 45.210 bytes | 26.064 bytes |
| Reducción | — | **42,35 %** |

Se comprobó la selección de 416 px en escritorio de 1350 px y en móvil de 390 px con densidad 1,75. Las pantallas de mayor densidad pueden elegir variantes mayores para conservar nitidez.

## Verificación

- `npm ci`: correcto; 0 vulnerabilidades notificadas.
- `npm run lint`: correcto.
- `npm run build`: correcto, incluida comprobación de TypeScript y 116 rutas generadas.
- `npm audit --audit-level=high`: 0 vulnerabilidades.
- Comparación de las 92 rutas antes/después: sin diferencias en canonical, hreflang ni selector de idioma.
- Auditoría SEO y comprobación ampliada locales y en producción: 92 URL correctas, 184 bloques JSON-LD, 26 artículos y 20 imágenes sociales verificadas.
- Revisión visual en escritorio y móvil de portada y servicio web; mascota interactiva y cambio español/inglés en un caso probados.
- El archivo corporativo de 416 px responde HTTP 200 en producción con el peso esperado.
- Servidor local de pruebas cerrado después de la validación.

La primera comparación auxiliar de rutas falló por comparar tuplas de Python contra listas leídas de JSON (`AssertionError: Cambió alguna ruta, canonical, hreflang o selector`). Tras normalizar ambos lados con la misma serialización, se confirmó que no había diferencias. El control corregido pasó en local y producción.

## Alcance de las puntuaciones

Un 100 en Lighthouse describe esa ejecución de laboratorio. No garantiza ausencia de todos los problemas de accesibilidad, primeras posiciones en Google ni menciones de asistentes de IA. El informe todavía no tiene datos suficientes de usuarios reales.

Se conservan los polyfills de compatibilidad que Next.js incluye en su runtime. Las oportunidades de código sin ejecutar en una carga inicial no demuestran por sí solas que todo ese código se pueda borrar: algunas funciones se usan al interactuar o navegar. Tampoco se modificaron las políticas de seguridad solamente para eliminar avisos informativos de Lighthouse, pues necesitan validación específica con analítica, formularios y autenticación.

Referencias: https://developer.chrome.com/docs/lighthouse/performance/performance-scoring y https://nextjs.org/docs/architecture/supported-browsers

Evidencias: `rendimiento-bundles-antes.json`, `rendimiento-bundles-produccion.json`, `rendimiento-build.txt`, `rendimiento-seo-produccion.json` y los informes PageSpeed guardados junto a este documento.
