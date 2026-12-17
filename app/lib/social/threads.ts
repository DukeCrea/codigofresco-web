import "server-only";

import { tokenVigente } from "./tokens";
import type { ResultadoRed } from "./tipos";

/**
 * Publicacion en Threads con la Graph API de Meta.
 *
 * Es un flujo de dos pasos: primero se crea un contenedor con el texto y
 * despues se publica citando su `creation_id`. La documentacion recomienda
 * esperar unos 30 segundos entre ambos, pero esa espera existe para que Meta
 * procese imagenes y video. Un contenedor de tipo TEXT esta listo enseguida,
 * asi que aqui se esperan solo unos segundos: en una funcion serverless con
 * limite de 60 segundos, dormir 30 se come el presupuesto entero y provoca
 * timeouts que parecen fallos de la API.
 */

const BASE = "https://graph.threads.net/v1.0";
const ESPERA_MS = 3000;

function dormir(ms: number) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

export async function publicarEnThreads(texto: string): Promise<ResultadoRed> {
  const en = new Date().toISOString();

  try {
    const token = await tokenVigente("threads");

    if (!token) {
      return { ok: false, en, error: "Threads no esta conectado o el token caduco." };
    }

    const usuario = token.cuentaId || "me";

    // Paso 1: contenedor.
    const contenedor = await fetch(`${BASE}/${usuario}/threads`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        media_type: "TEXT",
        text: texto,
        access_token: token.accessToken,
      }),
    });

    if (!contenedor.ok) {
      const detalle = (await contenedor.text()).slice(0, 300);
      return { ok: false, en, error: `Threads respondio ${contenedor.status}: ${detalle}` };
    }

    const { id: creationId } = (await contenedor.json()) as { id?: string };

    if (!creationId) {
      return { ok: false, en, error: "Threads no devolvio el id del contenedor." };
    }

    await dormir(ESPERA_MS);

    // Paso 2: publicar.
    const publicado = await fetch(`${BASE}/${usuario}/threads_publish`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        creation_id: creationId,
        access_token: token.accessToken,
      }),
    });

    if (!publicado.ok) {
      const detalle = (await publicado.text()).slice(0, 300);
      return {
        ok: false,
        en,
        error: `Threads no publico el contenedor ${creationId} (${publicado.status}): ${detalle}`,
      };
    }

    const { id } = (await publicado.json()) as { id?: string };

    return {
      ok: true,
      en,
      id,
      /* La API no devuelve la URL publica. Se arma con el usuario de Threads,
       * que se guarda al conectar precisamente para esto. */
      url: process.env.THREADS_USERNAME
        ? `https://www.threads.net/@${process.env.THREADS_USERNAME}/post/${id}`
        : undefined,
    };
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "Fallo desconocido.";
    return { ok: false, en, error: `No pudimos hablar con Threads: ${mensaje}` };
  }
}
