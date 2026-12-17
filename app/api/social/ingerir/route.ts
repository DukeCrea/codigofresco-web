import { candidatosDeBitacora } from "@/app/lib/social/bitacora";
import { guardarIdeas, huellasConocidas, type IdeaEntrante } from "@/app/lib/social/ideas";
import { crearPost, type PostEntrante } from "@/app/lib/social/posts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Puerta de entrada del recolector local.
 *
 * El recolector corre en el Mac porque las fuentes buenas viven ahi: los
 * repos, la memoria de Claude y las transcripciones de sesion. Vercel no ve
 * nada de eso. Asi que el Mac lee, redacta y empuja aqui; el servidor solo
 * guarda, avisa y publica.
 *
 * El reparto tiene una consecuencia util: si el Mac esta apagado la cola deja
 * de llenarse, pero lo ya aprobado se sigue publicando a su hora.
 */

function autorizado(request: Request) {
  const esperado = process.env.SOCIAL_INGEST_TOKEN?.trim();
  if (!esperado) return false;

  const recibido = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  return recibido === esperado;
}

export async function POST(request: Request) {
  if (!autorizado(request)) {
    return Response.json({ ok: false, error: "No autorizado." }, { status: 401 });
  }

  let cuerpo: { ideas?: IdeaEntrante[]; posts?: PostEntrante[] };

  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Cuerpo invalido." }, { status: 400 });
  }

  try {
    const ideas = Array.isArray(cuerpo.ideas) ? await guardarIdeas(cuerpo.ideas) : null;

    const posts: string[] = [];
    for (const post of cuerpo.posts || []) {
      const creado = await crearPost(post);
      posts.push(creado.id);
    }

    return Response.json({ ok: true, ideas, posts });
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "Fallo desconocido.";
    return Response.json({ ok: false, error: mensaje }, { status: 500 });
  }
}

/**
 * Lo que el recolector necesita saber antes de trabajar.
 *
 * Devuelve dos cosas en una sola llamada:
 *
 *  - `huellas`: lo ya propuesto, para saltarselo. Sin esto se redactaria de
 *    nuevo todo el historial en cada vuelta, que es la parte lenta y cara.
 *  - `bitacora`: los apuntes de trabajos, que viven en la base y el Mac no ve.
 */
export async function GET(request: Request) {
  if (!autorizado(request)) {
    return Response.json({ ok: false, error: "No autorizado." }, { status: 401 });
  }

  const url = new URL(request.url);
  const dias = Math.min(365, Math.max(1, Number(url.searchParams.get("dias")) || 45));
  const desde = new Date(Date.now() - dias * 86_400_000).toISOString().slice(0, 10);

  try {
    const [huellas, bitacora] = await Promise.all([
      huellasConocidas(),
      candidatosDeBitacora(desde).catch(() => []),
    ]);

    return Response.json({ ok: true, huellas: [...huellas], bitacora });
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "Fallo desconocido.";
    return Response.json({ ok: false, error: mensaje }, { status: 500 });
  }
}
