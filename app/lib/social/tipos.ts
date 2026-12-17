/**
 * Tipos del dispatcher, sin dependencias de servidor para que los pueda
 * importar tambien el componente de panel.
 */

export type OrigenIdea = "git" | "memoria" | "sesion" | "bitacora" | "manual";

export type EstadoIdea = "nueva" | "usada" | "descartada";

export type Red = "linkedin" | "threads";

export const redes: Red[] = ["linkedin", "threads"];

/**
 * Limites de texto de cada red.
 *
 * Threads corta en 500 y es el limite que manda: un texto pensado para
 * LinkedIn no cabe recortandolo, hay que escribirlo aparte. Por eso el post
 * guarda dos textos y no uno.
 */
export const limites: Record<Red, number> = {
  linkedin: 3000,
  threads: 500,
};

export const nombreRed: Record<Red, string> = {
  linkedin: "LinkedIn",
  threads: "Threads",
};

export type Idea = {
  id: string;
  huella: string;
  origen: OrigenIdea;
  proyecto: string;
  titulo: string;
  detalle?: string;
  referencia?: string;
  fecha?: string;
  interes: number;
  estado: EstadoIdea;
  createdAt: string;
};

export type EstadoPost = "borrador" | "aprobado" | "publicado" | "descartado" | "error";

/**
 * A quien le habla el post.
 *
 * No es una etiqueta decorativa: decide el CTA y el tono. Al cliente le
 * interesa que le resuelvas un problema que ya tiene; a quien contrata le
 * interesa como piensas cuando algo se rompe. El mismo hito da dos posts
 * distintos, y el que intenta servir a los dos no le sirve a ninguno.
 */
export type Objetivo = "cliente" | "trabajo";

export const objetivos: Objetivo[] = ["cliente", "trabajo"];

/**
 * Pilares de contenido.
 *
 * Publicar hitos sueltos produce un muro de anecdotas: cada post se entiende
 * solo y ninguno construye nada. Los pilares son las cuatro o cinco cosas por
 * las que quieres que te recuerden, y forzar cada post a caer en uno hace que
 * tres meses de publicaciones sumen a una reputacion concreta en vez de a un
 * diario de trabajo.
 */
export const pilares = [
  {
    id: "marketing-tecnico",
    nombre: "Marketing que sabe de codigo",
    descripcion:
      "El problema es de negocio y la solucion es tecnica. Es el diferencial: la mayoria de marketeros pide la solucion, no la implementa.",
  },
  {
    id: "ecommerce-latam",
    nombre: "E-commerce en LatAm de verdad",
    descripcion:
      "Vender en Panama y Venezuela: pasarelas que no existen, catalogos en dos monedas, restricciones que en los tutoriales gringos no aparecen.",
  },
  {
    id: "automatizar",
    nombre: "Automatizar lo aburrido",
    descripcion:
      "Bots, cargas masivas e IA aplicada a procesos reales de una empresa que factura, no a demos.",
  },
  {
    id: "error-caro",
    nombre: "El error caro",
    descripcion:
      "Lo que se rompio, cuanto costo y como se evita. Es el pilar que mas engancha porque el lector reconoce el susto.",
  },
  {
    id: "numeros",
    nombre: "Numeros que si importan",
    descripcion:
      "SEO tecnico, analitica y las veces que el panel de una plataforma miente sobre lo que de verdad esta pasando.",
  },
] as const;

export type PilarId = (typeof pilares)[number]["id"];

export function nombrePilar(id?: string) {
  return pilares.find((pilar) => pilar.id === id)?.nombre ?? id ?? "Sin pilar";
}

export type ResultadoRed = {
  ok: boolean;
  id?: string;
  url?: string;
  error?: string;
  en: string;
};

export type Post = {
  id: string;
  ideaId?: string;
  titulo: string;
  textoLinkedin: string;
  textoThreads: string;
  redes: Red[];
  estado: EstadoPost;
  objetivo: Objetivo;
  pilar?: string;
  cta?: string;
  programadoPara?: string;
  resultado: Partial<Record<Red, ResultadoRed>>;
  error?: string;
  avisadoEn?: string;
  createdAt: string;
  updatedAt: string;
};

export type Token = {
  red: Red;
  accessToken: string;
  refreshToken?: string;
  cuentaId?: string;
  expiraEn?: string;
  updatedAt: string;
};

/** Dias que faltan para que caduque el token. Negativo si ya caduco. */
export function diasParaCaducar(token: Pick<Token, "expiraEn">) {
  if (!token.expiraEn) return null;
  const ms = new Date(token.expiraEn).getTime() - Date.now();
  return Math.floor(ms / 86_400_000);
}
