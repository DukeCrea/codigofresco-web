import { proximaFranja, publicarPost } from "@/app/lib/social/despachar";
import { cambiarEstado, obtenerPost } from "@/app/lib/social/posts";
import { cerrarBotones, responderBoton } from "@/app/lib/social/telegram";
import { marcarIdea } from "@/app/lib/social/ideas";
import { nombreRed, type Red } from "@/app/lib/social/tipos";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Webhook de los botones del aviso.
 *
 * Telegram reintenta la entrega si no recibe un 200, asi que este endpoint
 * responde 200 incluso cuando la accion falla: el fallo se cuenta en el propio
 * chat. Devolver 500 provocaria que Telegram reenviara el mismo callback y el
 * post se publicara varias veces.
 */

type CallbackQuery = {
  id: string;
  data?: string;
  message?: { message_id: number; chat: { id: number } };
};

export async function POST(request: Request) {
  const secreto = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();

  /* Sin esta comprobacion, la URL del webhook es un boton de publicar abierto
   * a cualquiera que la adivine. */
  if (secreto && request.headers.get("x-telegram-bot-api-secret-token") !== secreto) {
    return Response.json({ ok: false }, { status: 401 });
  }

  let actualizacion: { callback_query?: CallbackQuery };

  try {
    actualizacion = await request.json();
  } catch {
    return Response.json({ ok: true });
  }

  const consulta = actualizacion.callback_query;
  if (!consulta?.data) return Response.json({ ok: true });

  const [accion, postId] = consulta.data.split(":");
  if (!postId) return Response.json({ ok: true });

  try {
    const resumen = await ejecutar(accion, postId);
    await responderBoton(consulta.id, resumen);

    if (consulta.message) {
      await cerrarBotones(consulta.message.chat.id, consulta.message.message_id, resumen);
    }
  } catch (error) {
    const texto = error instanceof Error ? error.message : "No se pudo completar.";
    await responderBoton(consulta.id, texto.slice(0, 190)).catch(() => {});
  }

  return Response.json({ ok: true });
}

async function ejecutar(accion: string, postId: string) {
  const post = await obtenerPost(postId);
  if (!post) return "Ese post ya no existe.";

  /* Publicar dos veces el mismo post lo duplica en el feed y no hay forma de
   * deshacerlo desde aqui, asi que se comprueba antes de tocar nada. */
  if (post.estado === "publicado") return "Ya estaba publicado.";
  if (post.estado === "descartado") return "Ya estaba descartado.";

  if (accion === "ok") {
    await cambiarEstado(postId, "aprobado");
    const resultado = await publicarPost({ ...post, estado: "aprobado" });

    const fallos = Object.entries(resultado)
      .filter(([, valor]) => valor && !valor.ok)
      .map(([red]) => nombreRed[red as Red]);

    if (post.ideaId) await marcarIdea(post.ideaId, "usada");

    return fallos.length === 0 ? "Publicado ✅" : `Fallo en ${fallos.join(" y ")}`;
  }

  if (accion === "pr") {
    const cuando = proximaFranja();
    await cambiarEstado(postId, "aprobado", cuando.toISOString());
    if (post.ideaId) await marcarIdea(post.ideaId, "usada");

    const legible = new Intl.DateTimeFormat("es-PA", {
      timeZone: process.env.SOCIAL_TZ?.trim() || "America/Panama",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(cuando);

    return `Programado para el ${legible}`;
  }

  if (accion === "no") {
    await cambiarEstado(postId, "descartado");

    /* La idea vuelve a la cola: lo que se descarto fue como estaba escrito,
     * no el hito. Marcarla usada perderia material bueno por un mal texto. */
    return "Descartado 🗑";
  }

  return "No entendi ese boton.";
}
