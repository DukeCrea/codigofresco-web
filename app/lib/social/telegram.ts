import "server-only";

import { limites, nombreRed, type Post } from "./tipos";

/**
 * Aviso por Telegram con los botones de aprobacion.
 *
 * Telegram limita `callback_data` a 64 bytes, asi que la accion viaja
 * abreviada: "ok:<uuid>" ocupa 39 y deja margen. Mandar el texto del post por
 * ahi no cabria; el webhook lo relee de la base con el id.
 */

const API = "https://api.telegram.org";

function credenciales() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  return token && chat ? { token, chat } : null;
}

export function telegramConfigurado() {
  return credenciales() !== null;
}

async function llamar(metodo: string, cuerpo: Record<string, unknown>) {
  const creds = credenciales();
  if (!creds) throw new Error("Falta configurar TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID.");

  const respuesta = await fetch(`${API}/bot${creds.token}/${metodo}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: creds.chat, ...cuerpo }),
  });

  if (!respuesta.ok) {
    const detalle = (await respuesta.text()).slice(0, 300);
    throw new Error(`Telegram respondio ${respuesta.status}: ${detalle}`);
  }

  return respuesta.json();
}

/** Telegram rompe el mensaje entero si un caracter de MarkdownV2 va suelto. */
function escapar(texto: string) {
  return texto.replace(/[_*[\]()~`>#+\-=|{}.!\\]/g, (caracter) => `\\${caracter}`);
}

function medidor(texto: string, maximo: number) {
  const usado = texto.length;
  const aviso = usado > maximo ? " ⚠️ se pasa" : "";
  return `${usado}/${maximo}${aviso}`;
}

export async function avisarBorrador(post: Post) {
  const cabecera = [
    `*Borrador listo* · ${escapar(post.objetivo === "trabajo" ? "🎯 Trabajo" : "💼 Cliente")}`,
    post.pilar ? `_${escapar(post.pilar)}_` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const cuerpo = [
    cabecera,
    "",
    escapar(post.textoLinkedin),
    "",
    `━━━ ${escapar(nombreRed.threads)} ━━━`,
    escapar(post.textoThreads),
    "",
    escapar(
      `LinkedIn ${medidor(post.textoLinkedin, limites.linkedin)} · ` +
        `Threads ${medidor(post.textoThreads, limites.threads)}`
    ),
  ].join("\n");

  await llamar("sendMessage", {
    text: cuerpo,
    parse_mode: "MarkdownV2",
    link_preview_options: { is_disabled: true },
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Publicar ya", callback_data: `ok:${post.id}` },
          { text: "🕐 Programar", callback_data: `pr:${post.id}` },
        ],
        [
          { text: "🗑 Descartar", callback_data: `no:${post.id}` },
          { text: "✏️ Abrir panel", url: `${baseUrl()}/panel/social` },
        ],
      ],
    },
  });
}

export async function avisar(texto: string) {
  if (!telegramConfigurado()) return;

  await llamar("sendMessage", {
    text: escapar(texto),
    parse_mode: "MarkdownV2",
    link_preview_options: { is_disabled: true },
  });
}

/** Quita los botones de un mensaje ya resuelto, para no poder pulsarlo dos veces. */
export async function cerrarBotones(chatId: number, messageId: number, resumen: string) {
  await llamar("editMessageReplyMarkup", {
    chat_id: chatId,
    message_id: messageId,
    reply_markup: { inline_keyboard: [[{ text: resumen, callback_data: "nada" }]] },
  });
}

export async function responderBoton(callbackQueryId: string, texto: string) {
  await llamar("answerCallbackQuery", {
    callback_query_id: callbackQueryId,
    text: texto,
    show_alert: false,
  });
}

export function baseUrl() {
  const explicita = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicita) return explicita.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;

  return "https://dukecrea.com";
}
