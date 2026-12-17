import "server-only";

import { getSupabase } from "../supabase";
import type { EstadoIdea, Idea, OrigenIdea } from "./tipos";

const origenes: OrigenIdea[] = ["git", "memoria", "sesion", "bitacora", "manual"];

type IdeaRow = {
  id: string;
  huella: string;
  origen: string;
  proyecto: string;
  titulo: string;
  detalle: string | null;
  referencia: string | null;
  fecha: string | null;
  interes: number;
  estado: string;
  created_at: string;
};

function rowToIdea(row: IdeaRow): Idea {
  return {
    id: row.id,
    huella: row.huella,
    origen: (origenes.includes(row.origen as OrigenIdea) ? row.origen : "manual") as OrigenIdea,
    proyecto: row.proyecto,
    titulo: row.titulo,
    detalle: row.detalle || undefined,
    referencia: row.referencia || undefined,
    fecha: row.fecha || undefined,
    interes: row.interes ?? 50,
    estado: (["nueva", "usada", "descartada"].includes(row.estado)
      ? row.estado
      : "nueva") as EstadoIdea,
    createdAt: row.created_at,
  };
}

function limpiar(valor: unknown, maximo = 240) {
  if (typeof valor !== "string") return "";
  return valor.replace(/\s+/g, " ").trim().slice(0, maximo);
}

function limpiarLargo(valor: unknown, maximo = 4000) {
  if (typeof valor !== "string") return "";
  return valor.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, maximo);
}

export type IdeaEntrante = {
  huella?: unknown;
  origen?: unknown;
  proyecto?: unknown;
  titulo?: unknown;
  detalle?: unknown;
  referencia?: unknown;
  fecha?: unknown;
  interes?: unknown;
};

/**
 * Guarda ideas evitando duplicados.
 *
 * El recolector local corre a diario sobre las mismas fuentes, asi que la
 * mayoria de lo que manda ya esta guardado. `upsert` con `ignoreDuplicates`
 * deja que la base resuelva la colision por `huella` en vez de consultar
 * primero y escribir despues: esa version tenia una carrera entre las dos
 * consultas y, con el recolector corriendo dos veces a la vez, duplicaba.
 *
 * Devuelve solo las ideas nuevas, que es lo que interesa reportar.
 */
export async function guardarIdeas(entrantes: IdeaEntrante[]) {
  const filas = entrantes
    .map((entrante) => {
      const titulo = limpiar(entrante.titulo, 200);
      const huella = limpiar(entrante.huella, 200);
      if (!titulo || !huella) return null;

      const origen = limpiar(entrante.origen, 20);
      const interes = Number(entrante.interes);
      const fecha = limpiar(entrante.fecha, 10);

      return {
        huella,
        titulo,
        origen: origenes.includes(origen as OrigenIdea) ? origen : "manual",
        proyecto: limpiar(entrante.proyecto, 120) || "General",
        detalle: limpiarLargo(entrante.detalle) || null,
        referencia: limpiar(entrante.referencia, 300) || null,
        fecha: /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? fecha : null,
        interes: Number.isFinite(interes) ? Math.min(100, Math.max(0, Math.round(interes))) : 50,
      };
    })
    .filter((fila): fila is NonNullable<typeof fila> => fila !== null);

  if (filas.length === 0) return { guardadas: 0, recibidas: entrantes.length, ideas: [] };

  const { data, error } = await getSupabase()
    .from("social_ideas")
    .upsert(filas, { onConflict: "huella", ignoreDuplicates: true })
    .select("*");

  if (error) {
    throw new Error(`No pudimos guardar las ideas: ${error.message}`);
  }

  const ideas = (data as IdeaRow[] | null)?.map(rowToIdea) ?? [];
  return { guardadas: ideas.length, recibidas: entrantes.length, ideas };
}

/** Ideas sin usar, las mas prometedoras primero. */
export async function listarIdeasNuevas(limite = 40) {
  const { data, error } = await getSupabase()
    .from("social_ideas")
    .select("*")
    .eq("estado", "nueva")
    .order("interes", { ascending: false })
    .order("fecha", { ascending: false, nullsFirst: false })
    .limit(limite);

  if (error) {
    throw new Error(`No pudimos cargar las ideas: ${error.message}`);
  }

  return (data as IdeaRow[]).map(rowToIdea);
}

export async function listarIdeas(estado?: EstadoIdea, limite = 100) {
  let consulta = getSupabase().from("social_ideas").select("*");
  if (estado) consulta = consulta.eq("estado", estado);

  const { data, error } = await consulta
    .order("created_at", { ascending: false })
    .limit(limite);

  if (error) {
    throw new Error(`No pudimos cargar las ideas: ${error.message}`);
  }

  return (data as IdeaRow[]).map(rowToIdea);
}

export async function marcarIdea(id: string, estado: EstadoIdea) {
  const { error } = await getSupabase().from("social_ideas").update({ estado }).eq("id", id);

  if (error) {
    throw new Error(`No pudimos actualizar la idea: ${error.message}`);
  }
}

/**
 * Huellas ya conocidas.
 *
 * El recolector la pide antes de trabajar para no gastar una llamada al
 * redactor por cada hito que ya propuso la semana pasada. Redactar es la parte
 * lenta y cara del proceso; comparar huellas es gratis.
 */
export async function huellasConocidas() {
  const { data, error } = await getSupabase().from("social_ideas").select("huella");

  if (error) {
    throw new Error(`No pudimos leer las huellas: ${error.message}`);
  }

  return new Set((data as { huella: string }[]).map((fila) => fila.huella));
}
