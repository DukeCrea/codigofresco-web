# Dispatcher de LinkedIn y Threads

Publica hitos reales de los proyectos en LinkedIn y Threads, con aprobación
tuya por Telegram. Vive en `/panel/social`.

## Por qué está partido en dos máquinas

El material bueno —los repos, la memoria de Claude, las transcripciones— vive
en el Mac. Vercel no ve nada de eso. Y el Mac se apaga, así que no puede ser
quien publique a las 8:15 de la mañana.

Así que cada mitad hace lo que puede hacer:

```
  MAC (cuando lo corras)                VERCEL (siempre)
  ─────────────────────                 ────────────────
  lee git + memoria + bitácora
  redacta con `claude -p`      ──────►  guarda borradores
  (usa tu suscripción,                  avisa por Telegram
   no la API de pago)                   publica a su hora
                                        avisa si un token caduca
```

Consecuencia práctica: **si el Mac está apagado la cola deja de llenarse, pero
lo que ya aprobaste se sigue publicando.** Que es justo al revés de lo que
importa que falle.

## Flujo

1. Corres `npm run social` en el Mac. Lee lo que hiciste, elige lo publicable y
   escribe los borradores.
2. El cron (cada 30 min) te manda **un** borrador por Telegram con botones.
   Uno y no todos: seis de golpe garantiza que no revisas ninguno.
3. Pulsas **Publicar ya**, **Programar** (siguiente día laborable a las 8:15) o
   **Descartar**.
4. Si descartas, la idea vuelve a la cola. Lo que descartaste fue el texto, no
   el hito.

Todo se puede hacer también desde `/panel/social`, con el texto editable y
contador de caracteres en vivo.

---

# Puesta en marcha

## 1. Base de datos

Pega `supabase/migrations/20260902_social.sql` en el SQL Editor del proyecto
`dukecrea-web`. Crea tres tablas nuevas y no toca ninguna existente.

## 2. Secretos propios

```bash
openssl rand -hex 32   # SOCIAL_INGEST_TOKEN
openssl rand -hex 32   # TELEGRAM_WEBHOOK_SECRET
openssl rand -hex 32   # CRON_SECRET  (si no lo tenías)
```

## 3. LinkedIn

1. [linkedin.com/developers/apps](https://www.linkedin.com/developers/apps) →
   **Create app**. Pide asociar una **Company Page**; si no tienes, créala —
   es requisito, no hay forma de saltárselo.
2. Pestaña **Products** → añade **Share on LinkedIn** y **Sign In with
   LinkedIn using OpenID Connect**. Los dos: el primero publica, el segundo es
   el único que da el id de tu cuenta, y sin ese id no se puede publicar.
3. Pestaña **Auth** → *Authorized redirect URLs*:
   ```
   https://dukecrea.com/api/social/conectar/linkedin
   ```
4. Copia **Client ID** y **Client Secret**.

> El token dura 60 días y **no se refresca solo**. El cron te avisa 7 días
> antes; reconectas desde `/panel/social` en dos clics.

## 4. Threads

1. [developers.facebook.com/apps](https://developers.facebook.com/apps) →
   **Create app** → caso de uso **Threads API**.
2. Permisos: `threads_basic` y `threads_content_publish`.
3. **Añádete como tester** de tu propia app y acepta la invitación desde tu
   cuenta de Threads. Sin acceso avanzado sólo puedes publicar en cuentas
   tester, y la tuya no lo es hasta que aceptes.
4. *Redirect callback URL*:
   ```
   https://dukecrea.com/api/social/conectar/threads
   ```
5. Copia **App ID** y **App Secret**.

## 5. Telegram

1. Habla con [@BotFather](https://t.me/BotFather) → `/newbot`. Bot nuevo, no
   reutilices el de Simón Camión: si algún día le pasas ese bot a otra persona,
   le pasarías también el botón de publicar en tu LinkedIn.
2. Escríbele algo a tu bot y saca tu `chat_id`:
   ```bash
   curl "https://api.telegram.org/bot<TOKEN>/getUpdates"
   ```
3. Registra el webhook:
   ```bash
   curl -X POST "https://api.telegram.org/bot<TOKEN>/setWebhook" \
     -d "url=https://dukecrea.com/api/social/telegram" \
     -d "secret_token=<TELEGRAM_WEBHOOK_SECRET>"
   ```

## 6. Variables

Todas en Vercel (Project → Settings → Environment Variables). Ver
`.env.example` para la lista comentada.

En el Mac, `.env.local` sólo necesita:

```
SOCIAL_INGEST_TOKEN=<el mismo de Vercel>
SOCIAL_INGEST_URL=https://dukecrea.com
```

La clave de Supabase **no** hace falta en el Mac: la bitácora se la sirve el
servidor.

## 7. Conectar

Despliega, entra en `/panel/social` y pulsa **Conectar** en cada red.

---

# Uso diario

```bash
npm run social                  # últimos 14 días
npm run social -- --dias 30     # más historia
npm run social -- --seco        # imprime lo que haría, no envía nada
npm run social -- --sesiones    # incluye transcripciones de Claude Code
```

Empieza siempre con `--seco` la primera vez, para ver qué material encuentra
antes de llenar la cola.

## Ajustar cómo escribe

Todo el criterio de redacción está en `deploy/social/redactor.md`: los pilares,
el tono, lo que está prohibido, y las reglas de confidencialidad (nunca nombrar
a tu empleador, nunca inventar cifras). Es un `.md` normal — edítalo y el
siguiente `npm run social` ya lo usa.

Si los posts salen mal, el problema casi siempre está ahí y no en el código.

## Cadencia

El cron manda un borrador cada 30 minutos **sólo si hay borradores sin avisar**.
El ritmo real lo pones tú al correr el recolector. Para posicionarte, 2–3 posts
por semana sostenidos rinden más que siete una semana y ninguno el mes
siguiente.

---

# Cuando algo falla

| Síntoma | Causa casi segura |
|---|---|
| LinkedIn devuelve **426** | La versión de la API caducó. Sube `LINKEDIN_API_VERSION` al mes actual (`YYYYMM`). |
| LinkedIn devuelve **403** | Falta el producto *Share on LinkedIn* aprobado en la app. |
| Threads devuelve **190** | Token caducado. Reconecta en `/panel/social`. |
| Threads publica en blanco | El contenedor se creó pero no se publicó. Mira `resultado` en el panel: trae el `creation_id`. |
| Los botones de Telegram no hacen nada | El webhook no está registrado, o el `secret_token` no coincide. |
| `npm run social` no encuentra nada | Normal si no has hecho commits ni tocado la memoria en 14 días. Prueba `--dias 60`. |
| El recolector redacta pero no sube | `SOCIAL_INGEST_TOKEN` distinto entre el Mac y Vercel. |

## Lo que el sistema no hace a propósito

- **No refresca tokens solo.** Ambas redes lo permitirían, pero el refresco
  silencioso esconde el día que deja de funcionar. Prefiere avisarte.
- **No reintenta lo ya publicado.** Un reintento sobre un post que sí salió lo
  duplica en el feed, y de eso no hay vuelta atrás.
- **No publica sin ti.** Nunca. Es tu nombre.
