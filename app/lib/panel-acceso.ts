import { createHmac, timingSafeEqual } from "crypto";
import { Resend } from "resend";
import { siteConfig } from "./site";

/**
 * Acceso de emergencia al panel.
 *
 * La contraseña del panel vive en una variable de entorno marcada como
 * sensible en Vercel, así que no se puede recuperar: ni siquiera `vercel env
 * pull` la devuelve. Si se pierde, la única salida era editarla a mano en el
 * panel de Vercel y volver a desplegar.
 *
 * Esto ofrece una segunda puerta: un enlace de un solo uso enviado al correo
 * del dueño, válido 15 minutos, que crea la sesión sin pedir la contraseña.
 *
 * El token se firma con la propia contraseña como secreto. Tiene una
 * consecuencia deliberada: al cambiar la contraseña, todos los enlaces
 * emitidos antes dejan de valer.
 */

const VIGENCIA_MS = 15 * 60 * 1000;

function secreto() {
  const valor = process.env.DUKECREA_PANEL_PASSWORD?.trim();
  if (valor) return valor;
  return process.env.NODE_ENV === "production" ? "" : "dukecrea-local";
}

function firmar(caduca: number) {
  return createHmac("sha256", secreto()).update(`panel-acceso:${caduca}`).digest("hex");
}

/** Crea un token con la caducidad incorporada. */
export function crearToken() {
  const caduca = Date.now() + VIGENCIA_MS;
  return `${caduca}.${firmar(caduca)}`;
}

/**
 * Comprueba un token. Devuelve false ante cualquier duda: formato raro,
 * caducado, o firma que no corresponde.
 */
export function tokenValido(token: string) {
  if (!secreto()) return false;

  const partes = token.split(".");
  if (partes.length !== 2) return false;

  const caduca = Number(partes[0]);
  if (!Number.isFinite(caduca) || Date.now() > caduca) return false;

  // Comparación en tiempo constante: comparar firmas con === filtra por
  // longitud y permite deducir la firma carácter a carácter midiendo tiempos.
  const esperada = Buffer.from(firmar(caduca), "hex");
  const recibida = Buffer.from(partes[1], "hex");
  if (esperada.length !== recibida.length) return false;

  return timingSafeEqual(esperada, recibida);
}

/**
 * Envía el enlace al correo del dueño. El destinatario NO se elige desde el
 * formulario: sale de la configuración. Así, lo peor que puede hacer quien
 * abuse del botón es llenar de correos una bandeja que ya es suya.
 */
export async function enviarEnlaceDeAcceso(baseUrl: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const para = (process.env.LEADS_EMAIL_TO || siteConfig.email).trim();
  const desde = (process.env.LEADS_EMAIL_FROM || "DukeCrea <onboarding@resend.dev>").trim();

  if (!apiKey) return { ok: false as const, motivo: "Falta configurar el envío de correo." };
  if (!secreto()) return { ok: false as const, motivo: "El panel no tiene contraseña configurada." };

  const enlace = `${baseUrl}/panel/acceso?token=${encodeURIComponent(crearToken())}`;

  const { error } = await new Resend(apiKey).emails.send({
    from: desde,
    to: para,
    subject: "Acceso al panel de DukeCrea",
    text: [
      "Alguien pidió entrar al panel sin la contraseña.",
      "",
      "Si has sido tú, abre este enlace en los próximos 15 minutos:",
      enlace,
      "",
      "Si no has sido tú, ignora este mensaje: el enlace caduca solo y",
      "nadie más lo ha recibido.",
    ].join("\n"),
    html: `
      <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;max-width:520px;color:#111827;line-height:1.6">
        <p style="margin:0 0 16px">Alguien pidió entrar al panel sin la contraseña.</p>
        <p style="margin:0 0 20px">Si has sido tú, abre este enlace en los próximos <strong>15 minutos</strong>:</p>
        <p style="margin:0 0 24px">
          <a href="${enlace}" style="display:inline-block;background:#111827;color:#fff;text-decoration:none;padding:12px 22px;border-radius:6px;font-weight:600">Entrar al panel</a>
        </p>
        <p style="margin:0;color:#6b7280;font-size:13px">
          Si no has sido tú, ignora este mensaje: el enlace caduca solo y nadie más lo ha recibido.
        </p>
      </div>
    `,
  });

  if (error) return { ok: false as const, motivo: "No se pudo enviar el correo." };
  return { ok: true as const, para };
}
