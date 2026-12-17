"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { despacharCola, proximaFranja, publicarPost } from "@/app/lib/social/despachar";
import { marcarIdea } from "@/app/lib/social/ideas";
import {
  actualizarPost,
  cambiarEstado,
  crearPost,
  obtenerPost,
} from "@/app/lib/social/posts";
import { nombreRed, type Red } from "@/app/lib/social/tipos";
import { borrarToken } from "@/app/lib/social/tokens";
import { isPanelAuthorized } from "../actions";

const RUTA = "/panel/social";

function texto(formData: FormData, campo: string) {
  return String(formData.get(campo) || "");
}

/**
 * Misma envoltura que usa el resto del panel: exige sesion y convierte
 * cualquier fallo en un aviso visible en vez de la pantalla de error de Next.
 */
async function protegida(tarea: () => Promise<string | void>) {
  if (!(await isPanelAuthorized())) {
    redirect("/panel?error=session");
  }

  let aviso: string | void;

  try {
    aviso = await tarea();
  } catch (error) {
    if (error instanceof Error && error.message === "NEXT_REDIRECT") throw error;
    if (typeof error === "object" && error && "digest" in error) {
      const digest = String((error as { digest?: unknown }).digest || "");
      if (digest.startsWith("NEXT_REDIRECT")) throw error;
    }

    const mensaje = error instanceof Error ? error.message : "No pudimos completar la accion.";
    revalidatePath(RUTA);
    redirect(`${RUTA}?error=${encodeURIComponent(mensaje)}`);
  }

  revalidatePath(RUTA);
  redirect(aviso ? `${RUTA}?aviso=${encodeURIComponent(aviso)}` : RUTA);
}

function datosPost(formData: FormData) {
  return {
    titulo: texto(formData, "titulo"),
    textoLinkedin: texto(formData, "textoLinkedin"),
    textoThreads: texto(formData, "textoThreads"),
    objetivo: texto(formData, "objetivo"),
    pilar: texto(formData, "pilar"),
    cta: texto(formData, "cta"),
    redes: formData.getAll("redes").map(String),
  };
}

export async function guardarPost(formData: FormData) {
  const id = texto(formData, "id");

  await protegida(async () => {
    await actualizarPost(id, datosPost(formData));
    return "Cambios guardados.";
  });
}

export async function crearPostManual(formData: FormData) {
  await protegida(async () => {
    await crearPost({ ...datosPost(formData), ideaId: texto(formData, "ideaId") });
    return "Borrador creado.";
  });
}

/**
 * Publica ahora mismo.
 *
 * No delega en el cron: quien pulsa este boton esta mirando la pantalla y
 * espera ver el resultado, no enterarse dentro de media hora.
 */
export async function publicarAhora(formData: FormData) {
  const id = texto(formData, "id");

  await protegida(async () => {
    const post = await obtenerPost(id);
    if (!post) return "Ese post ya no existe.";
    if (post.estado === "publicado") return "Ese post ya estaba publicado.";

    await cambiarEstado(id, "aprobado");
    const resultado = await publicarPost({ ...post, estado: "aprobado" });

    if (post.ideaId) await marcarIdea(post.ideaId, "usada");

    const fallos = Object.entries(resultado)
      .filter(([, valor]) => valor && !valor.ok)
      .map(([red, valor]) => `${nombreRed[red as Red]}: ${valor?.error}`);

    return fallos.length === 0 ? "Publicado." : `Con fallos — ${fallos.join(" | ")}`;
  });
}

export async function programarPost(formData: FormData) {
  const id = texto(formData, "id");
  const cuando = texto(formData, "programadoPara");

  await protegida(async () => {
    /* Sin fecha escrita se usa la siguiente franja laborable, que es lo que
     * se quiere el 90% de las veces y ahorra abrir el selector. */
    const fecha = cuando ? new Date(cuando) : proximaFranja();

    if (Number.isNaN(fecha.getTime())) {
      throw new Error("Esa fecha no se entiende.");
    }

    await cambiarEstado(id, "aprobado", fecha.toISOString());

    const post = await obtenerPost(id);
    if (post?.ideaId) await marcarIdea(post.ideaId, "usada");

    return `Programado para ${fecha.toLocaleString("es-PA", {
      timeZone: process.env.SOCIAL_TZ?.trim() || "America/Panama",
    })}.`;
  });
}

export async function descartarPost(formData: FormData) {
  const id = texto(formData, "id");

  await protegida(async () => {
    await cambiarEstado(id, "descartado");
    return "Borrador descartado. La idea vuelve a la cola.";
  });
}

export async function volverABorrador(formData: FormData) {
  const id = texto(formData, "id");

  await protegida(async () => {
    await cambiarEstado(id, "borrador", "");
    return "De vuelta a borrador.";
  });
}

export async function descartarIdea(formData: FormData) {
  const id = texto(formData, "id");

  await protegida(async () => {
    await marcarIdea(id, "descartada");
    return "Idea descartada.";
  });
}

export async function despacharAhora() {
  await protegida(async () => {
    const informe = await despacharCola();
    return informe.length === 0
      ? "No habia nada pendiente de publicar."
      : `Despachados ${informe.length} post(s).`;
  });
}

export async function desconectarRed(formData: FormData) {
  const red = texto(formData, "red") as Red;

  await protegida(async () => {
    await borrarToken(red);
    return `${nombreRed[red] || red} desconectado.`;
  });
}
