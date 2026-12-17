#!/usr/bin/env node
/**
 * Recolector de hitos para el dispatcher de LinkedIn y Threads.
 *
 * Corre en el Mac y no en Vercel porque las fuentes buenas viven aqui: los
 * repos, la memoria de Claude y las transcripciones de sesion. El servidor no
 * ve nada de eso.
 *
 * Flujo:
 *   1. Pregunta al servidor que hitos ya conoce (y le pide los de la bitacora,
 *      que viven en la base).
 *   2. Recoge candidatos de git, de la memoria y —si se pide— de las sesiones.
 *   3. Le pasa lo nuevo a `claude -p`, que elige y redacta.
 *   4. Empuja ideas y borradores al panel.
 *
 * Redactar es la parte lenta, asi que el paso 1 existe para no volver a
 * escribir cada vuelta lo que ya se propuso la semana pasada.
 *
 * Uso:
 *   node deploy/social/recolector.mjs                 # ultimos 14 dias
 *   node deploy/social/recolector.mjs --dias 30
 *   node deploy/social/recolector.mjs --seco          # no publica nada, imprime
 *   node deploy/social/recolector.mjs --sesiones      # incluye transcripciones
 */

import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const ejecutar = promisify(execFile);

/* -------------------------------------------------------------------------
 * Configuracion
 * ---------------------------------------------------------------------- */

const RAIZ_PROYECTOS = join(homedir(), "MisProyectos");
const MEMORIA = join(homedir(), ".claude", "projects", "-Users-dukecrea", "memory");
const SESIONES = join(homedir(), ".claude", "projects", "-Users-dukecrea");
const PROMPT = resolve(fileURLToPath(new URL("./redactor.md", import.meta.url)));

/** Cuantos candidatos se le pasan al redactor de una vez. */
const MAXIMO_CANDIDATOS = 14;

const argumentos = process.argv.slice(2);
const opcion = (nombre, pordefecto) => {
  const indice = argumentos.indexOf(`--${nombre}`);
  return indice === -1 ? pordefecto : argumentos[indice + 1];
};
const bandera = (nombre) => argumentos.includes(`--${nombre}`);

const DIAS = Number(opcion("dias", 14));
const SECO = bandera("seco");
const CON_SESIONES = bandera("sesiones");

const URL_BASE = (process.env.SOCIAL_INGEST_URL || "https://dukecrea.com").replace(/\/$/, "");
const TOKEN = process.env.SOCIAL_INGEST_TOKEN;

/* -------------------------------------------------------------------------
 * Utilidades
 * ---------------------------------------------------------------------- */

const desde = new Date(Date.now() - DIAS * 86_400_000);
const desdeISO = desde.toISOString().slice(0, 10);

function huella(texto) {
  return createHash("sha1").update(texto).digest("hex").slice(0, 24);
}

function registrar(...partes) {
  process.stderr.write(`${partes.join(" ")}\n`);
}

/* -------------------------------------------------------------------------
 * Fuente: git
 * ---------------------------------------------------------------------- */

/**
 * Mensajes que no dan post por mucho que se insista. Se filtran aqui y no en
 * el redactor porque cada candidato que llega alla cuesta tokens y diluye la
 * seleccion: con veinte "wip" dentro, los dos hitos buenos se pierden.
 */
const RUIDO = /^(wip|fix typo|typo|lint|format|prettier|bump|deps?|chore|merge branch|revert|initial commit|update readme|amend|rebase|\.{3})/i;

async function candidatosDeGit() {
  if (!existsSync(RAIZ_PROYECTOS)) return [];

  const entradas = await readdir(RAIZ_PROYECTOS, { withFileTypes: true });
  const candidatos = [];

  for (const entrada of entradas) {
    if (!entrada.isDirectory()) continue;

    const repo = join(RAIZ_PROYECTOS, entrada.name);
    if (!existsSync(join(repo, ".git"))) continue;

    let salida;
    try {
      const { stdout } = await ejecutar(
        "git",
        [
          "-C", repo,
          "log",
          `--since=${desdeISO}`,
          "--no-merges",
          "--format=%H%x1f%ad%x1f%s%x1f%b%x1e",
          "--date=short",
        ],
        { maxBuffer: 8 * 1024 * 1024 }
      );
      salida = stdout;
    } catch {
      continue;
    }

    for (const registro of salida.split("\x1e")) {
      const limpio = registro.trim();
      if (!limpio) continue;

      const [sha, fecha, asunto, cuerpo = ""] = limpio.split("\x1f");
      if (!sha || !asunto || RUIDO.test(asunto.trim())) continue;

      /* Un asunto de cuatro palabras sin cuerpo casi nunca tiene historia
       * detras. Se exige algo de sustancia antes de gastar redaccion en el. */
      if (asunto.length < 25 && cuerpo.trim().length < 40) continue;

      candidatos.push({
        huella: `git:${sha.slice(0, 12)}`,
        origen: "git",
        proyecto: entrada.name,
        titulo: asunto.trim().slice(0, 200),
        detalle: cuerpo.trim().slice(0, 2000) || undefined,
        referencia: `${entrada.name} · ${sha.slice(0, 7)}`,
        fecha,
      });
    }
  }

  return candidatos;
}

/* -------------------------------------------------------------------------
 * Fuente: memoria
 * ---------------------------------------------------------------------- */

/**
 * Los ficheros de memoria son la mejor fuente y la mas dificil de aprovechar:
 * cada uno cuenta meses de un proyecto, no un hito suelto. Se manda el
 * documento entero y el redactor extrae el momento publicable.
 *
 * La huella lleva el hash del contenido, no solo el nombre: cuando un fichero
 * se actualiza con algo nuevo vuelve a entrar como candidato, en vez de
 * quedar descartado para siempre por haberse visto una vez.
 */
async function candidatosDeMemoria() {
  if (!existsSync(MEMORIA)) return [];

  const ficheros = (await readdir(MEMORIA)).filter(
    (nombre) => nombre.endsWith(".md") && nombre !== "MEMORY.md"
  );

  const candidatos = [];

  for (const nombre of ficheros) {
    const ruta = join(MEMORIA, nombre);
    const info = await stat(ruta);
    if (info.mtime < desde) continue;

    const contenido = await readFile(ruta, "utf8");
    const cuerpo = contenido.replace(/^---[\s\S]*?---\n/, "").trim();
    if (cuerpo.length < 200) continue;

    candidatos.push({
      huella: `memoria:${nombre}:${huella(cuerpo).slice(0, 10)}`,
      origen: "memoria",
      proyecto: nombre.replace(/\.md$/, "").replace(/^proyecto[_-]/, ""),
      titulo: (cuerpo.match(/^#+\s*(.+)$/m)?.[1] || nombre.replace(/\.md$/, "")).slice(0, 200),
      detalle: cuerpo.slice(0, 6000),
      referencia: `memoria · ${nombre}`,
      fecha: info.mtime.toISOString().slice(0, 10),
    });
  }

  return candidatos;
}

/* -------------------------------------------------------------------------
 * Fuente: sesiones
 * ---------------------------------------------------------------------- */

/**
 * Transcripciones de Claude Code. Detras de una bandera porque son enormes y
 * muy ruidosas: solo se extraen los mensajes del usuario, que es donde estan
 * los "no funciona X" y los "resolvi Y" que sirven de material.
 */
async function candidatosDeSesiones() {
  if (!existsSync(SESIONES)) return [];

  const ficheros = (await readdir(SESIONES)).filter((n) => n.endsWith(".jsonl"));
  const candidatos = [];

  for (const nombre of ficheros.slice(-25)) {
    const ruta = join(SESIONES, nombre);
    const info = await stat(ruta);
    if (info.mtime < desde) continue;

    let contenido;
    try {
      contenido = await readFile(ruta, "utf8");
    } catch {
      continue;
    }

    const frases = [];

    for (const linea of contenido.split("\n")) {
      if (!linea.trim()) continue;

      let registro;
      try {
        registro = JSON.parse(linea);
      } catch {
        continue;
      }

      if (registro?.type !== "user") continue;

      const texto = typeof registro.message?.content === "string"
        ? registro.message.content
        : Array.isArray(registro.message?.content)
          ? registro.message.content.map((p) => p?.text || "").join(" ")
          : "";

      const limpio = texto.replace(/\s+/g, " ").trim();

      /* Los resultados de herramienta y los recordatorios del sistema entran
       * como mensajes de usuario y no son cosas que Duke escribiera. */
      if (!limpio || limpio.length < 40 || limpio.length > 600) continue;
      if (limpio.includes("<system-reminder>") || limpio.startsWith("{")) continue;

      frases.push(limpio);
    }

    if (frases.length < 3) continue;

    candidatos.push({
      huella: `sesion:${nombre.slice(0, 8)}:${huella(frases.join("")).slice(0, 10)}`,
      origen: "sesion",
      proyecto: "Sesión de trabajo",
      titulo: frases[0].slice(0, 200),
      detalle: frases.slice(0, 40).join("\n"),
      referencia: `sesión · ${nombre.slice(0, 8)}`,
      fecha: info.mtime.toISOString().slice(0, 10),
    });
  }

  return candidatos;
}

/* -------------------------------------------------------------------------
 * Servidor
 * ---------------------------------------------------------------------- */

async function pedirContexto() {
  const respuesta = await fetch(`${URL_BASE}/api/social/ingerir?dias=${DIAS}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });

  if (!respuesta.ok) {
    throw new Error(`El panel respondió ${respuesta.status}: ${(await respuesta.text()).slice(0, 200)}`);
  }

  return respuesta.json();
}

async function empujar(cuerpo) {
  const respuesta = await fetch(`${URL_BASE}/api/social/ingerir`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify(cuerpo),
  });

  if (!respuesta.ok) {
    throw new Error(`El panel respondió ${respuesta.status}: ${(await respuesta.text()).slice(0, 200)}`);
  }

  return respuesta.json();
}

/* -------------------------------------------------------------------------
 * Redaccion
 * ---------------------------------------------------------------------- */

/**
 * Extrae el JSON de la respuesta del modelo.
 *
 * Se le pide JSON pelado, pero a veces llega envuelto en un bloque de codigo
 * o con una linea de cortesia delante. Recortar hasta las llaves exteriores es
 * mas barato que perder la vuelta entera por un "Aquí tienes:".
 */
function extraerJson(salida) {
  const sinBloque = salida.replace(/```(?:json)?\n?/g, "").trim();
  const inicio = sinBloque.indexOf("{");
  const fin = sinBloque.lastIndexOf("}");

  if (inicio === -1 || fin === -1) {
    throw new Error(`El redactor no devolvió JSON:\n${salida.slice(0, 400)}`);
  }

  return JSON.parse(sinBloque.slice(inicio, fin + 1));
}

async function redactar(candidatos) {
  const instrucciones = await readFile(PROMPT, "utf8");

  const entrada = [
    instrucciones,
    "",
    "---",
    "",
    `## Hitos candidatos (${candidatos.length})`,
    "",
    "```json",
    JSON.stringify(candidatos, null, 2),
    "```",
    "",
    "Elige los que valgan la pena y devuelve el JSON. Nada más.",
  ].join("\n");

  registrar(`→ redactando con claude (${candidatos.length} candidatos)…`);

  const { stdout } = await ejecutar(
    "claude",
    ["-p", "--max-turns", "1"],
    { input: entrada, maxBuffer: 16 * 1024 * 1024, timeout: 10 * 60_000 }
  );

  return extraerJson(stdout);
}

/* -------------------------------------------------------------------------
 * Principal
 * ---------------------------------------------------------------------- */

async function principal() {
  if (!TOKEN) {
    registrar("Falta SOCIAL_INGEST_TOKEN. Expórtalo o ponlo en .env.local.");
    process.exit(1);
  }

  registrar(`Recolectando desde ${desdeISO}…`);

  const contexto = await pedirContexto();
  const conocidas = new Set(contexto.huellas || []);

  const fuentes = await Promise.all([
    candidatosDeGit(),
    candidatosDeMemoria(),
    CON_SESIONES ? candidatosDeSesiones() : Promise.resolve([]),
  ]);

  const todos = [...fuentes.flat(), ...(contexto.bitacora || [])];
  const nuevos = todos.filter((candidato) => !conocidas.has(candidato.huella));

  registrar(
    `${todos.length} candidatos · ${nuevos.length} nuevos ` +
      `(git ${fuentes[0].length}, memoria ${fuentes[1].length}, ` +
      `sesiones ${fuentes[2].length}, bitácora ${(contexto.bitacora || []).length})`
  );

  if (nuevos.length === 0) {
    registrar("Nada nuevo. Fin.");
    return;
  }

  /* Los de la bitacora primero: son los unicos que Duke escribio a proposito
   * para acordarse, asi que ya vienen filtrados por un humano. */
  const orden = { bitacora: 0, memoria: 1, git: 2, sesion: 3 };
  const seleccion = nuevos
    .sort((a, b) => (orden[a.origen] - orden[b.origen]) || (b.fecha || "").localeCompare(a.fecha || ""))
    .slice(0, MAXIMO_CANDIDATOS);

  const resultado = await redactar(seleccion);
  const posts = resultado.posts || [];

  registrar(`← ${posts.length} post(s) redactados, ${(resultado.descartados || []).length} descartados`);

  for (const descartado of resultado.descartados || []) {
    registrar(`   ✗ ${descartado.huella}: ${descartado.porque}`);
  }

  /* Las ideas se guardan TODAS, tambien las que el redactor descarto: asi no
   * se vuelven a proponer manana y la vuelta siguiente es mas barata. */
  const ideas = seleccion.map((candidato) => {
    const usado = posts.find((post) => post.huella === candidato.huella);
    return { ...candidato, interes: usado?.interes ?? 20 };
  });

  const porHuella = new Map(ideas.map((idea) => [idea.huella, idea]));

  const borradores = posts
    .filter((post) => post.textoLinkedin && post.textoThreads)
    .map((post) => ({
      titulo: post.titulo || porHuella.get(post.huella)?.titulo || "Sin título",
      textoLinkedin: post.textoLinkedin,
      textoThreads: post.textoThreads,
      objetivo: post.objetivo === "trabajo" ? "trabajo" : "cliente",
      pilar: post.pilar,
      cta: post.cta,
      redes: ["linkedin", "threads"],
    }));

  if (SECO) {
    console.log(JSON.stringify({ ideas, posts: borradores }, null, 2));
    registrar("Modo seco: no se envió nada.");
    return;
  }

  const respuesta = await empujar({ ideas, posts: borradores });

  registrar(
    `✓ ${respuesta.ideas?.guardadas ?? 0} idea(s) nuevas, ` +
      `${respuesta.posts?.length ?? 0} borrador(es) en ${URL_BASE}/panel/social`
  );
}

principal().catch((error) => {
  registrar(`✗ ${error.message}`);
  process.exit(1);
});
