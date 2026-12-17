import "server-only";

import { getSupabase } from "../supabase";
import type { Red, Token } from "./tipos";

type TokenRow = {
  red: string;
  access_token: string;
  refresh_token: string | null;
  cuenta_id: string | null;
  expira_en: string | null;
  updated_at: string;
};

function rowToToken(row: TokenRow): Token {
  return {
    red: row.red as Red,
    accessToken: row.access_token,
    refreshToken: row.refresh_token || undefined,
    cuentaId: row.cuenta_id || undefined,
    expiraEn: row.expira_en || undefined,
    updatedAt: row.updated_at,
  };
}

export async function guardarToken(entrada: {
  red: Red;
  accessToken: string;
  refreshToken?: string;
  cuentaId?: string;
  /** Segundos de vida que devuelve la red al emitir el token. */
  expiraEnSegundos?: number;
}) {
  const expira = entrada.expiraEnSegundos
    ? new Date(Date.now() + entrada.expiraEnSegundos * 1000).toISOString()
    : null;

  const { error } = await getSupabase().from("social_tokens").upsert(
    {
      red: entrada.red,
      access_token: entrada.accessToken,
      refresh_token: entrada.refreshToken || null,
      cuenta_id: entrada.cuentaId || null,
      expira_en: expira,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "red" }
  );

  if (error) {
    throw new Error(`No pudimos guardar el token de ${entrada.red}: ${error.message}`);
  }
}

export async function obtenerToken(red: Red) {
  const { data, error } = await getSupabase()
    .from("social_tokens")
    .select("*")
    .eq("red", red)
    .maybeSingle();

  if (error) {
    throw new Error(`No pudimos leer el token de ${red}: ${error.message}`);
  }

  return data ? rowToToken(data as TokenRow) : null;
}

export async function listarTokens() {
  const { data, error } = await getSupabase().from("social_tokens").select("*");

  if (error) {
    throw new Error(`No pudimos leer las conexiones: ${error.message}`);
  }

  return (data as TokenRow[]).map(rowToToken);
}

export async function borrarToken(red: Red) {
  const { error } = await getSupabase().from("social_tokens").delete().eq("red", red);

  if (error) {
    throw new Error(`No pudimos desconectar ${red}: ${error.message}`);
  }
}

/**
 * Token utilizable, o null.
 *
 * Se considera caducado cinco minutos antes de tiempo. Sin ese margen, un
 * token que vence durante la propia peticion pasa la comprobacion y falla en
 * la llamada a la red, que es donde el fallo cuesta mas de diagnosticar.
 */
export async function tokenVigente(red: Red) {
  const token = await obtenerToken(red);
  if (!token) return null;

  if (token.expiraEn && new Date(token.expiraEn).getTime() - 5 * 60_000 < Date.now()) {
    return null;
  }

  return token;
}
