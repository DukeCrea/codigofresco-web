import "server-only";

import { publicarEnLinkedin } from "./linkedin";
import { guardarResultado, postsListosParaPublicar } from "./posts";
import { publicarEnThreads } from "./threads";
import { avisar } from "./telegram";
import { limites, nombreRed, type Post, type Red, type ResultadoRed } from "./tipos";

/**
 * Franja de publicacion.
 *
 * Se publica en dias laborables por la manana. No es superticion: LinkedIn es
 * una red de horario de oficina y un post del sabado por la noche compite con
 * nada pero tampoco lo ve nadie. La hora se puede mover por entorno.
 */
const HORA_POR_DEFECTO = 8;
const MINUTO_POR_DEFECTO = 15;

function zona() {
  return process.env.SOCIAL_TZ?.trim() || "America/Panama";
}

/**
 * Siguiente hueco laborable para publicar.
 *
 * Trabaja sobre la hora local de `SOCIAL_TZ` y no sobre la del servidor:
 * Vercel corre en UTC, asi que calcular "manana a las 8" con `Date` local
 * publicaria a las 3 de la madrugada en Panama.
 */
export function proximaFranja(desde = new Date()): Date {
  const hora = Number(process.env.SOCIAL_HORA) || HORA_POR_DEFECTO;
  const minuto = Number(process.env.SOCIAL_MINUTO) || MINUTO_POR_DEFECTO;

  const formateador = new Intl.DateTimeFormat("en-CA", {
    timeZone: zona(),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const partes = (fecha: Date) => {
    const mapa = new Map(formateador.formatToParts(fecha).map((p) => [p.type, p.value]));
    return {
      dia: `${mapa.get("year")}-${mapa.get("month")}-${mapa.get("day")}`,
      hora: Number(mapa.get("hour")),
      minuto: Number(mapa.get("minute")),
    };
  };

  /* Se avanza dia a dia sobre el calendario local y se convierte a UTC al
   * final, probando el desfase real de la zona ese dia concreto. Asi el
   * cambio de horario de verano no desplaza la publicacion una hora. */
  for (let salto = 0; salto < 10; salto += 1) {
    const tanteo = new Date(desde.getTime() + salto * 86_400_000);
    const { dia } = partes(tanteo);

    const objetivoUtc = instanteDe(dia, hora, minuto);
    const diaSemana = new Date(`${dia}T12:00:00Z`).getUTCDay();

    if (diaSemana === 0 || diaSemana === 6) continue;
    if (objetivoUtc.getTime() <= desde.getTime()) continue;

    return objetivoUtc;
  }

  return new Date(desde.getTime() + 86_400_000);
}

/** Convierte "2026-09-03" + 8:15 en la zona configurada a un instante UTC. */
function instanteDe(dia: string, hora: number, minuto: number) {
  const hh = String(hora).padStart(2, "0");
  const mm = String(minuto).padStart(2, "0");
  const comoUtc = new Date(`${dia}T${hh}:${mm}:00Z`);

  const enZona = new Intl.DateTimeFormat("en-CA", {
    timeZone: zona(),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(comoUtc);

  const mapa = new Map(enZona.map((p) => [p.type, p.value]));
  const vistoComoUtc = Date.UTC(
    Number(mapa.get("year")),
    Number(mapa.get("month")) - 1,
    Number(mapa.get("day")),
    Number(mapa.get("hour")),
    Number(mapa.get("minute"))
  );

  const desfase = vistoComoUtc - comoUtc.getTime();
  return new Date(comoUtc.getTime() - desfase);
}

const publicadores: Record<Red, (texto: string) => Promise<ResultadoRed>> = {
  linkedin: publicarEnLinkedin,
  threads: publicarEnThreads,
};

function textoPara(post: Post, red: Red) {
  return red === "linkedin" ? post.textoLinkedin : post.textoThreads;
}

/**
 * Publica un post en todas sus redes.
 *
 * Las redes van en serie y no en paralelo a proposito: si el post lleva un
 * error de bulto, verlo fallar en la primera red antes de mandarlo a la
 * segunda evita repetir el destrozo en dos sitios.
 */
export async function publicarPost(post: Post) {
  const resultado: Partial<Record<Red, ResultadoRed>> = { ...post.resultado };

  for (const red of post.redes) {
    /* No se reintenta lo que ya salio bien: reintentar un post publicado lo
     * duplica en el feed, y de eso no hay vuelta atras. */
    if (resultado[red]?.ok) continue;

    const texto = textoPara(post, red);

    if (texto.length > limites[red]) {
      resultado[red] = {
        ok: false,
        en: new Date().toISOString(),
        error: `El texto de ${nombreRed[red]} tiene ${texto.length} caracteres y el limite es ${limites[red]}.`,
      };
      continue;
    }

    resultado[red] = await publicadores[red](texto);
  }

  await guardarResultado(post.id, resultado);
  return resultado;
}

/** Vacia la cola de posts aprobados cuya hora ya paso. */
export async function despacharCola() {
  const pendientes = await postsListosParaPublicar();
  const informe: { id: string; titulo: string; resultado: Partial<Record<Red, ResultadoRed>> }[] = [];

  for (const post of pendientes) {
    const resultado = await publicarPost(post);
    informe.push({ id: post.id, titulo: post.titulo, resultado });

    const fallos = Object.entries(resultado)
      .filter(([, valor]) => valor && !valor.ok)
      .map(([red, valor]) => `${nombreRed[red as Red]}: ${valor?.error}`);

    if (fallos.length > 0) {
      await avisar(`No pude publicar "${post.titulo}".\n${fallos.join("\n")}`);
    } else {
      const enlaces = Object.values(resultado)
        .map((valor) => valor?.url)
        .filter(Boolean)
        .join("\n");
      await avisar(`Publicado: ${post.titulo}${enlaces ? `\n${enlaces}` : ""}`);
    }
  }

  return informe;
}
