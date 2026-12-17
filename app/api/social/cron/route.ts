import { despacharCola } from "@/app/lib/social/despachar";
import { marcarAvisado, siguienteBorradorSinAvisar } from "@/app/lib/social/posts";
import { avisar, avisarBorrador, telegramConfigurado } from "@/app/lib/social/telegram";
import { diasParaCaducar } from "@/app/lib/social/tipos";
import { listarTokens } from "@/app/lib/social/tokens";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Threads exige esperar entre crear el contenedor y publicarlo, y una cola con
 * varios posts encadena esas esperas. El limite por defecto de 10 segundos se
 * queda corto. */
export const maxDuration = 60;

/**
 * El dispatcher.
 *
 * Corre cada media hora (ver `vercel.json`) y hace tres cosas, en este orden:
 *
 *   1. Publica lo aprobado cuya hora ya llego.
 *   2. Manda a Telegram el siguiente borrador para que lo apruebes.
 *   3. Avisa si algun token esta a punto de caducar.
 *
 * Publicar va primero: si el aviso falla porque Telegram esta caido, lo que ya
 * estaba aprobado sale igual. Al reves, un fallo del aviso bloquearia la cola.
 */
export async function GET(request: Request) {
  const secreto = process.env.CRON_SECRET?.trim();

  if (secreto && request.headers.get("authorization") !== `Bearer ${secreto}`) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const informe: Record<string, unknown> = { en: new Date().toISOString() };

  try {
    informe.publicados = await despacharCola();
  } catch (error) {
    informe.errorPublicando = mensaje(error);
  }

  try {
    informe.avisado = await avisarSiguienteBorrador();
  } catch (error) {
    informe.errorAvisando = mensaje(error);
  }

  try {
    informe.tokens = await revisarCaducidades();
  } catch (error) {
    informe.errorTokens = mensaje(error);
  }

  return Response.json({ ok: true, ...informe });
}

/**
 * Manda un borrador por Telegram, como mucho uno por vuelta.
 *
 * Uno y no todos: recibir seis borradores de golpe garantiza que no se revisa
 * ninguno. De uno en uno la cola avanza al ritmo al que de verdad se aprueba.
 */
async function avisarSiguienteBorrador() {
  if (!telegramConfigurado()) return "Telegram no esta configurado.";

  const post = await siguienteBorradorSinAvisar();
  if (!post) return null;

  await avisarBorrador(post);
  await marcarAvisado(post.id);

  return { id: post.id, titulo: post.titulo };
}

/**
 * Avisa de tokens proximos a caducar.
 *
 * LinkedIn y Threads emiten tokens de unos 60 dias y ninguna de las dos avisa
 * cuando vencen: el dispatcher simplemente dejaria de publicar sin ruido. Se
 * avisa a los 7 dias, que da margen para reconectar sin prisa.
 */
async function revisarCaducidades() {
  const tokens = await listarTokens();
  const estado: Record<string, number | null> = {};

  for (const token of tokens) {
    const dias = diasParaCaducar(token);
    estado[token.red] = dias;

    if (dias !== null && dias <= 7) {
      await avisar(
        dias < 0
          ? `El token de ${token.red} ya caduco. Reconectalo en /panel/social o el dispatcher no publica.`
          : `El token de ${token.red} caduca en ${dias} dias. Reconectalo en /panel/social.`
      );
    }
  }

  return estado;
}

function mensaje(error: unknown) {
  return error instanceof Error ? error.message : "Fallo desconocido.";
}

/** Permite forzar una vuelta desde el panel sin esperar al cron. */
export async function POST(request: Request) {
  return GET(request);
}
