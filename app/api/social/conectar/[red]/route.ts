import { createHmac, timingSafeEqual } from "crypto";
import { isPanelAuthorized } from "@/app/panel/actions";
import { baseUrl } from "@/app/lib/social/telegram";
import { guardarToken } from "@/app/lib/social/tokens";
import { redes, type Red } from "@/app/lib/social/tipos";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Conectar y reconectar LinkedIn y Threads.
 *
 * La misma URL hace las dos mitades del baile de OAuth: sin `code` manda al
 * usuario a autorizar, con `code` recoge el token. Se hace asi para que en el
 * panel de cada red haya que registrar una sola URL de redireccion; tener dos
 * rutas obligaba a mantener cuatro URLs sincronizadas entre dos paneles
 * ajenos, y equivocarse en una sola da un error de OAuth ilegible.
 *
 * Ambas redes emiten tokens de unos 60 dias. No hay refresco automatico: hay
 * que volver a pasar por aqui. El cron avisa por Telegram con 7 dias de
 * antelacion para que no pille por sorpresa.
 */

function urlDeRetorno(red: Red) {
  return `${baseUrl()}/api/social/conectar/${red}`;
}

/* El `state` es la unica defensa contra que alguien te haga conectar SU cuenta
 * a TU dispatcher mandandote un enlace. Se firma con el secreto de sesion. */
function firmarEstado(red: Red) {
  const caduca = Date.now() + 10 * 60_000;
  const firma = createHmac("sha256", secretoEstado())
    .update(`${red}:${caduca}`)
    .digest("hex");
  return `${caduca}.${firma}`;
}

function estadoValido(red: Red, estado: string | null) {
  if (!estado) return false;

  const [caducaTexto, firma] = estado.split(".");
  const caduca = Number(caducaTexto);

  if (!Number.isFinite(caduca) || Date.now() > caduca || !firma) return false;

  const esperada = Buffer.from(
    createHmac("sha256", secretoEstado()).update(`${red}:${caduca}`).digest("hex"),
    "hex"
  );
  const recibida = Buffer.from(firma, "hex");

  if (esperada.length !== recibida.length) return false;
  return timingSafeEqual(esperada, recibida);
}

function secretoEstado() {
  return process.env.SESSION_SECRET?.trim() || process.env.DUKECREA_PANEL_PASSWORD?.trim() || "dukecrea";
}

function volverAlPanel(mensaje: string, ok = false) {
  const clave = ok ? "aviso" : "error";
  return Response.redirect(
    `${baseUrl()}/panel/social?${clave}=${encodeURIComponent(mensaje)}`,
    303
  );
}

export async function GET(request: Request, contexto: { params: Promise<{ red: string }> }) {
  const { red: redTexto } = await contexto.params;

  if (!redes.includes(redTexto as Red)) {
    return Response.json({ ok: false, error: "Red desconocida." }, { status: 404 });
  }

  const red = redTexto as Red;

  /* Conectar una cuenta es una accion del dueño, no publica: sin sesion del
   * panel cualquiera podria enganchar su cuenta o desconectar la tuya. */
  if (!(await isPanelAuthorized())) {
    return Response.redirect(`${baseUrl()}/panel?error=session`, 303);
  }

  const url = new URL(request.url);
  const codigo = url.searchParams.get("code");
  const errorOauth = url.searchParams.get("error_description") || url.searchParams.get("error");

  if (errorOauth) {
    return volverAlPanel(`${red} rechazo la conexion: ${errorOauth}`);
  }

  if (!codigo) {
    return Response.redirect(autorizacion(red, firmarEstado(red)), 303);
  }

  if (!estadoValido(red, url.searchParams.get("state"))) {
    return volverAlPanel("La conexion caduco o venia de otro sitio. Intentalo otra vez.");
  }

  try {
    if (red === "linkedin") await canjearLinkedin(codigo);
    else await canjearThreads(codigo);

    return volverAlPanel(`${red} conectado.`, true);
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "Fallo desconocido.";
    return volverAlPanel(`No pudimos conectar ${red}: ${mensaje}`);
  }
}

function autorizacion(red: Red, estado: string) {
  if (red === "linkedin") {
    const parametros = new URLSearchParams({
      response_type: "code",
      client_id: exigir("LINKEDIN_CLIENT_ID"),
      redirect_uri: urlDeRetorno("linkedin"),
      state: estado,
      /* `openid profile` no es decorativo: es lo que permite leer el id de la
       * cuenta en /v2/userinfo, y sin ese id no se puede publicar. */
      scope: "openid profile w_member_social",
    });
    return `https://www.linkedin.com/oauth/v2/authorization?${parametros}`;
  }

  const parametros = new URLSearchParams({
    client_id: exigir("THREADS_APP_ID"),
    redirect_uri: urlDeRetorno("threads"),
    scope: "threads_basic,threads_content_publish",
    response_type: "code",
    state: estado,
  });
  return `https://threads.net/oauth/authorize?${parametros}`;
}

function exigir(variable: string) {
  const valor = process.env[variable]?.trim();
  if (!valor) throw new Error(`Falta la variable de entorno ${variable}.`);
  return valor;
}

async function canjearLinkedin(codigo: string) {
  const respuesta = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: codigo,
      redirect_uri: urlDeRetorno("linkedin"),
      client_id: exigir("LINKEDIN_CLIENT_ID"),
      client_secret: exigir("LINKEDIN_CLIENT_SECRET"),
    }),
  });

  if (!respuesta.ok) {
    throw new Error(`token ${respuesta.status}: ${(await respuesta.text()).slice(0, 200)}`);
  }

  const datos = (await respuesta.json()) as { access_token: string; expires_in?: number };

  /* El id de la persona no viene con el token: hay que pedirlo aparte y
   * envolverlo en un URN, que es el formato que espera la Posts API. */
  const perfil = await fetch("https://api.linkedin.com/v2/userinfo", {
    headers: { Authorization: `Bearer ${datos.access_token}` },
  });

  if (!perfil.ok) {
    throw new Error(`no pudimos leer tu perfil (${perfil.status})`);
  }

  const { sub } = (await perfil.json()) as { sub?: string };
  if (!sub) throw new Error("LinkedIn no devolvio el id de la cuenta.");

  await guardarToken({
    red: "linkedin",
    accessToken: datos.access_token,
    cuentaId: `urn:li:person:${sub}`,
    expiraEnSegundos: datos.expires_in,
  });
}

async function canjearThreads(codigo: string) {
  // Paso 1: token corto, una hora de vida.
  const corto = await fetch("https://graph.threads.net/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: exigir("THREADS_APP_ID"),
      client_secret: exigir("THREADS_APP_SECRET"),
      grant_type: "authorization_code",
      redirect_uri: urlDeRetorno("threads"),
      code: codigo,
    }),
  });

  if (!corto.ok) {
    throw new Error(`token corto ${corto.status}: ${(await corto.text()).slice(0, 200)}`);
  }

  const datosCortos = (await corto.json()) as { access_token: string; user_id?: number | string };

  /* Paso 2: cambiarlo por uno de 60 dias. Sin este canje el dispatcher
   * dejaria de publicar una hora despues de conectarlo. */
  const largo = await fetch(
    `https://graph.threads.net/access_token?${new URLSearchParams({
      grant_type: "th_exchange_token",
      client_secret: exigir("THREADS_APP_SECRET"),
      access_token: datosCortos.access_token,
    })}`
  );

  if (!largo.ok) {
    throw new Error(`token largo ${largo.status}: ${(await largo.text()).slice(0, 200)}`);
  }

  const datosLargos = (await largo.json()) as { access_token: string; expires_in?: number };

  await guardarToken({
    red: "threads",
    accessToken: datosLargos.access_token,
    cuentaId: datosCortos.user_id ? String(datosCortos.user_id) : undefined,
    expiraEnSegundos: datosLargos.expires_in,
  });
}
