import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente de Supabase compartido por los modulos nuevos.
 *
 * `leads.ts` y `trabajos.ts` traen cada uno su propia copia de esta funcion,
 * de cuando eran lo unico que tocaba la base. No se han migrado aqui a
 * proposito: funcionan, estan probados en produccion y cambiarlos no era parte
 * de montar el dispatcher. Lo nuevo si entra por aqui.
 */

let cached: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (cached) return cached;

  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    throw new Error("Faltan las variables de entorno SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY.");
  }

  cached = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return cached;
}
