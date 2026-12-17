import "server-only";

import { getSupabase } from "../supabase";

/**
 * Apuntes de la bitacora de trabajos como candidatos a post.
 *
 * `trabajo_eventos` ya existia para releer un proyecto terminado y entender
 * por que se decidio lo que se decidio. Resulta que eso es exactamente el
 * material de un buen post, asi que el dispatcher lee de ahi en vez de pedir
 * un backlog aparte que habria que alimentar dos veces.
 *
 * Se leen desde el servidor y no desde el recolector local para que la clave
 * de servicio de Supabase no tenga que vivir en el Mac.
 */

type EventoRow = {
  id: string;
  fecha: string;
  tipo: string;
  titulo: string;
  detalle: string | null;
  trabajos: { cliente: string; titulo: string } | null;
};

export async function candidatosDeBitacora(desde: string, limite = 60) {
  const { data, error } = await getSupabase()
    .from("trabajo_eventos")
    .select("id, fecha, tipo, titulo, detalle, trabajos(cliente, titulo)")
    /* "Decision" queda fuera a proposito: casi siempre es contexto interno
     * ("acordamos hacerlo en dos fases") que no le dice nada a nadie de
     * fuera. Hito, Incidente y Aprendizaje si tienen historia. */
    .in("tipo", ["Hito", "Incidente", "Aprendizaje"])
    .gte("fecha", desde)
    .order("fecha", { ascending: false })
    .limit(limite);

  if (error) {
    throw new Error(`No pudimos leer la bitacora: ${error.message}`);
  }

  return (data as unknown as EventoRow[]).map((evento) => ({
    huella: `bitacora:${evento.id}`,
    origen: "bitacora" as const,
    proyecto: evento.trabajos?.cliente || "General",
    titulo: evento.titulo,
    detalle: [evento.trabajos?.titulo, evento.tipo, evento.detalle]
      .filter(Boolean)
      .join(" — "),
    referencia: `bitácora · ${evento.tipo}`,
    fecha: evento.fecha,
  }));
}
