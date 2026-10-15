# Indexación de codigofresco.com

Qué hace falta para que Google y Bing conozcan el sitio, y qué revisar después de
cada cambio de contenido. Estado al 2026-10-15.

## Lo que ya está en el código

| Pieza | Dónde |
|---|---|
| `sitemap.xml` con todas las páginas indexables (español e inglés) | `app/sitemap.ts` |
| `robots.txt` que bloquea solo `/panel` y `/api/` | `app/robots.ts` |
| Canonical y `hreflang` es/en en cada página | `buildMetadata` en `app/lib/seo.ts`, pares en `app/lib/i18n/config.ts` |
| JSON-LD: empresa, sitio, servicios, casos, artículos, FAQ y producto ZoDesk | layouts y cada página |
| `llms.txt` para asistentes de IA | `public/llms.txt` |
| IndexNow (Bing, Yandex, Seznam, Naver) | `npm run indexnow` |
| Verificación de Search Console y Bing por variables de entorno | `siteVerification()` en `app/lib/seo.ts` |
| Auditor técnico: HTTP 200, UTF-8, un H1, title, description, canonical, og:image, JSON-LD válido, sin noindex ni mojibake | `npm run audit:seo` |

## Pasos manuales (una sola vez)

El DNS de `codigofresco.com` y de `zodesk.lat` está en **Cloudflare**.

### 1. Google Search Console

Recomendado: propiedad de tipo **Dominio**, que cubre `www`, `http` y `https` de una vez.

1. Entrar a <https://search.google.com/search-console> con la cuenta de la empresa.
2. Agregar propiedad → **Dominio** → `codigofresco.com`.
3. Google entrega un registro `TXT` (`google-site-verification=...`). Crearlo en
   Cloudflare → DNS → Registros → Agregar registro → Tipo `TXT`, nombre `@`.
4. Volver a Search Console y pulsar **Verificar** (puede tardar unos minutos).
5. En **Sitemaps**, enviar `https://codigofresco.com/sitemap.xml`.
6. En **Inspección de URLs**, pedir la indexación de las páginas nuevas:
   - `https://codigofresco.com/productos/zodesk`
   - `https://codigofresco.com/industrias/talleres-de-latoneria-y-pintura`
   - `https://codigofresco.com/recursos/cuanto-cuesta-una-pagina-web-en-panama`
   - `https://codigofresco.com/recursos/por-que-mi-pagina-web-no-aparece-en-google`
   - `https://codigofresco.com/recursos/software-para-concesionarios-de-autos`

Alternativa sin tocar el DNS: propiedad de tipo **Prefijo de URL** con método
**Etiqueta HTML**. Copiar solo el valor de `content="..."` a la variable
`GOOGLE_SITE_VERIFICATION` en Vercel (Project → Settings → Environment Variables,
entorno Production) y volver a desplegar.

### 2. Bing Webmaster Tools

1. Entrar a <https://www.bing.com/webmasters>.
2. Lo más rápido: **Importar desde Google Search Console** (trae el sitio y el
   sitemap ya verificados).
3. Si no, agregar el sitio y verificar con la metaetiqueta: copiar el valor de
   `msvalidate.01` a `BING_SITE_VERIFICATION` en Vercel y volver a desplegar.

Bing alimenta a ChatGPT, Copilot y otros asistentes, así que importa aunque el
tráfico directo de Bing sea poco.

### 3. Perfil de Empresa de Google

Para las búsquedas locales ("páginas web en Panamá", "agencia de software Panamá")
Google muestra primero el mapa. Crear el perfil en <https://business.google.com>
con categoría *Diseñador de sitios web* o *Empresa de software*, enlazado a
`https://codigofresco.com`.

## Después de cada despliegue con contenido nuevo

```bash
npm run build && npm start            # en otra terminal
AUDIT_BASE_URL=http://127.0.0.1:3000 npm run audit:seo
# ya en producción:
AUDIT_BASE_URL=https://codigofresco.com npm run audit:seo
npm run indexnow                      # avisa a Bing de todas las URLs del sitemap
```

Y en Search Console, pedir la indexación de las URLs nuevas (paso 1.6).

## zodesk.lat

Ya está verificado en Google y Bing, con sitemap, canonical, JSON-LD y su propio
IndexNow (`scripts/indexnow.py` en el repo `DukeCrea/zodesk`). Los dos sitios se
enlazan entre sí: `codigofresco.com/productos/zodesk` apunta a `zodesk.lat`, y el
pie de `zodesk.lat` dice "Hecho por CodigoFresco" con enlace de vuelta. En el
JSON-LD de ZoDesk, CodigoFresco figura como `author` y `parentOrganization`.

Si cambian los precios en `zodesk.lat`, hay que actualizarlos también en
`app/lib/productos.ts`, porque van en el JSON-LD de la página del producto.
