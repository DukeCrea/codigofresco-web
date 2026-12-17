import "server-only";

import { getSupabase } from "../supabase";
import {
  limites,
  redes as todasLasRedes,
  type EstadoPost,
  type Objetivo,
  type Post,
  type Red,
  type ResultadoRed,
} from "./tipos";

const estados: EstadoPost[] = ["borrador", "aprobado", "publicado", "descartado", "error"];

type PostRow = {
  id: string;
  idea_id: string | null;
  titulo: string;
  texto_linkedin: string;
  texto_threads: string;
  redes: string[] | null;
  estado: string;
  objetivo: string;
  pilar: string | null;
  cta: string | null;
  programado_para: string | null;
  resultado: Record<string, ResultadoRed> | null;
  error: string | null;
  avisado_en: string | null;
  created_at: string;
  updated_at: string;
};

function rowToPost(row: PostRow): Post {
  return {
    id: row.id,
    ideaId: row.idea_id || undefined,
    titulo: row.titulo,
    textoLinkedin: row.texto_linkedin,
    textoThreads: row.texto_threads,
    redes: (row.redes || []).filter((red): red is Red => todasLasRedes.includes(red as Red)),
    estado: (estados.includes(row.estado as EstadoPost) ? row.estado : "borrador") as EstadoPost,
    objetivo: (row.objetivo === "trabajo" ? "trabajo" : "cliente") as Objetivo,
    pilar: row.pilar || undefined,
    cta: row.cta || undefined,
    programadoPara: row.programado_para || undefined,
    resultado: (row.resultado || {}) as Partial<Record<Red, ResultadoRed>>,
    error: row.error || undefined,
    avisadoEn: row.avisado_en || undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function limpiar(valor: unknown, maximo: number) {
  if (typeof valor !== "string") return "";
  return valor.replace(/\r\n/g, "\n").replace(/\n{4,}/g, "\n\n\n").trim().slice(0, maximo);
}

export type PostEntrante = {
  ideaId?: unknown;
  titulo?: unknown;
  textoLinkedin?: unknown;
  textoThreads?: unknown;
  redes?: unknown;
  objetivo?: unknown;
  pilar?: unknown;
  cta?: unknown;
  programadoPara?: unknown;
};

function validar(entrante: PostEntrante) {
  const textoLinkedin = limpiar(entrante.textoLinkedin, limites.linkedin);
  const textoThreads = limpiar(entrante.textoThreads, limites.threads);

  if (!textoLinkedin) throw new Error("El post no tiene texto para LinkedIn.");
  if (!textoThreads) throw new Error("El post no tiene texto para Threads.");

  const pedidas = Array.isArray(entrante.redes) ? entrante.redes.map(String) : todasLasRedes;
  const redes = todasLasRedes.filter((red) => pedidas.includes(red));

  if (redes.length === 0) throw new Error("Elige al menos una red donde publicar.");

  return {
    titulo: limpiar(entrante.titulo, 200) || textoLinkedin.split("\n")[0].slice(0, 120),
    textoLinkedin,
    textoThreads,
    redes,
    objetivo: entrante.objetivo === "trabajo" ? "trabajo" : "cliente",
    pilar: limpiar(entrante.pilar, 60) || null,
    cta: limpiar(entrante.cta, 300) || null,
  };
}

export async function crearPost(entrante: PostEntrante) {
  const valido = validar(entrante);
  const ideaId = limpiar(entrante.ideaId, 60);
  const programado = limpiar(entrante.programadoPara, 40);

  const { data, error } = await getSupabase()
    .from("social_posts")
    .insert({
      idea_id: ideaId || null,
      titulo: valido.titulo,
      texto_linkedin: valido.textoLinkedin,
      texto_threads: valido.textoThreads,
      redes: valido.redes,
      objetivo: valido.objetivo,
      pilar: valido.pilar,
      cta: valido.cta,
      programado_para: programado || null,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(`No pudimos guardar el post: ${error.message}`);
  }

  return rowToPost(data as PostRow);
}

export async function actualizarPost(id: string, entrante: PostEntrante) {
  const valido = validar(entrante);
  const programado = limpiar(entrante.programadoPara, 40);

  const { error } = await getSupabase()
    .from("social_posts")
    .update({
      titulo: valido.titulo,
      texto_linkedin: valido.textoLinkedin,
      texto_threads: valido.textoThreads,
      redes: valido.redes,
      objetivo: valido.objetivo,
      pilar: valido.pilar,
      cta: valido.cta,
      programado_para: programado || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(`No pudimos actualizar el post: ${error.message}`);
  }
}

export async function cambiarEstado(id: string, estado: EstadoPost, programadoPara?: string) {
  const cambios: Record<string, unknown> = { estado, updated_at: new Date().toISOString() };

  if (programadoPara !== undefined) {
    cambios.programado_para = programadoPara || null;
  }

  /* Al reaprobar algo que fallo se limpia el error: dejarlo pegado hace que el
   * panel siga mostrando en rojo un post que ya se corrigio. */
  if (estado === "aprobado") cambios.error = null;

  const { error } = await getSupabase().from("social_posts").update(cambios).eq("id", id);

  if (error) {
    throw new Error(`No pudimos cambiar el estado del post: ${error.message}`);
  }
}

export async function obtenerPost(id: string) {
  const { data, error } = await getSupabase()
    .from("social_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`No pudimos cargar el post: ${error.message}`);
  }

  return data ? rowToPost(data as PostRow) : null;
}

export async function listarPosts(estado?: EstadoPost, limite = 60) {
  let consulta = getSupabase().from("social_posts").select("*");
  if (estado) consulta = consulta.eq("estado", estado);

  const { data, error } = await consulta
    .order("created_at", { ascending: false })
    .limit(limite);

  if (error) {
    throw new Error(`No pudimos cargar los posts: ${error.message}`);
  }

  return (data as PostRow[]).map(rowToPost);
}

/**
 * Posts aprobados a los que ya les llego la hora.
 *
 * `programado_para` nulo cuenta como "en cuanto pases": un post aprobado desde
 * Telegram sin elegir hora sale en la siguiente vuelta del cron, que es lo que
 * espera quien pulsa "publicar ahora".
 */
export async function postsListosParaPublicar(limite = 5) {
  const ahora = new Date().toISOString();

  const { data, error } = await getSupabase()
    .from("social_posts")
    .select("*")
    .eq("estado", "aprobado")
    .or(`programado_para.is.null,programado_para.lte.${ahora}`)
    .order("programado_para", { ascending: true, nullsFirst: true })
    .limit(limite);

  if (error) {
    throw new Error(`No pudimos cargar la cola de publicacion: ${error.message}`);
  }

  return (data as PostRow[]).map(rowToPost);
}

/** El mejor borrador pendiente de que lo revises. */
export async function siguienteBorradorSinAvisar() {
  const { data, error } = await getSupabase()
    .from("social_posts")
    .select("*")
    .eq("estado", "borrador")
    .is("avisado_en", null)
    .order("created_at", { ascending: true })
    .limit(1);

  if (error) {
    throw new Error(`No pudimos buscar borradores: ${error.message}`);
  }

  const filas = data as PostRow[];
  return filas.length > 0 ? rowToPost(filas[0]) : null;
}

export async function marcarAvisado(id: string) {
  const { error } = await getSupabase()
    .from("social_posts")
    .update({ avisado_en: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(`No pudimos marcar el aviso: ${error.message}`);
  }
}

/**
 * Guarda como fue la publicacion en cada red.
 *
 * El estado final es `publicado` si al menos una red acepto el post. Con dos
 * redes y un token caducado, marcarlo `error` esconderia que en la otra si
 * salio, y el post se volveria a publicar duplicado al reintentar.
 */
export async function guardarResultado(
  id: string,
  resultado: Partial<Record<Red, ResultadoRed>>
) {
  const valores = Object.values(resultado);
  const alguna = valores.some((valor) => valor?.ok);
  const fallos = valores.filter((valor) => valor && !valor.ok);

  const { error } = await getSupabase()
    .from("social_posts")
    .update({
      resultado,
      estado: alguna ? "publicado" : "error",
      error: fallos.length > 0 ? fallos.map((fallo) => fallo?.error).join(" | ").slice(0, 500) : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(`No pudimos guardar el resultado: ${error.message}`);
  }
}
