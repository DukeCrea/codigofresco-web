import "server-only";

import { tokenVigente } from "./tokens";
import type { ResultadoRed } from "./tipos";

/**
 * Publicacion en LinkedIn con la Posts API (`/rest/posts`).
 *
 * Dos detalles del protocolo que no son evidentes:
 *
 *  - La cabecera `LinkedIn-Version` es obligatoria y va en formato YYYYMM.
 *    LinkedIn retira versiones con el tiempo, asi que se deja configurable por
 *    entorno para poder subirla sin desplegar codigo.
 *  - Al crear un post, la respuesta viene VACIA. El identificador llega en la
 *    cabecera `x-restli-id`. Leer el cuerpo esperando un id devuelve siempre
 *    undefined y parece un fallo silencioso.
 */

const API = "https://api.linkedin.com/rest/posts";
const VERSION_POR_DEFECTO = "202607";

/**
 * LinkedIn interpreta parentesis y corchetes como sintaxis de anotaciones en
 * `commentary` y rechaza el post con un error poco descriptivo si aparecen sin
 * escapar. La lista sale de la documentacion de "Little Text Format".
 */
function escaparComentario(texto: string) {
  return texto.replace(/[\\<>()\[\]{}@|~_*#]/g, (caracter) => `\\${caracter}`);
}

export async function publicarEnLinkedin(texto: string): Promise<ResultadoRed> {
  const en = new Date().toISOString();

  try {
    const token = await tokenVigente("linkedin");

    if (!token) {
      return { ok: false, en, error: "LinkedIn no esta conectado o el token caduco." };
    }

    if (!token.cuentaId) {
      return { ok: false, en, error: "Falta el identificador de la cuenta de LinkedIn." };
    }

    const respuesta = await fetch(API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0",
        "LinkedIn-Version": process.env.LINKEDIN_API_VERSION?.trim() || VERSION_POR_DEFECTO,
      },
      body: JSON.stringify({
        author: token.cuentaId,
        commentary: escaparComentario(texto),
        visibility: "PUBLIC",
        distribution: {
          feedDistribution: "MAIN_FEED",
          targetEntities: [],
          thirdPartyDistributionChannels: [],
        },
        lifecycleState: "PUBLISHED",
        isReshareDisabledByAuthor: false,
      }),
    });

    if (!respuesta.ok) {
      const detalle = (await respuesta.text()).slice(0, 300);
      return { ok: false, en, error: `LinkedIn respondio ${respuesta.status}: ${detalle}` };
    }

    const id = respuesta.headers.get("x-restli-id") || undefined;

    return {
      ok: true,
      en,
      id,
      url: id ? `https://www.linkedin.com/feed/update/${id}/` : undefined,
    };
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "Fallo desconocido.";
    return { ok: false, en, error: `No pudimos hablar con LinkedIn: ${mensaje}` };
  }
}
