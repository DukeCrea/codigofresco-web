#!/usr/bin/env node
/**
 * Crea en Stripe un servicio de cobro mensual recurrente:
 * producto + precio mensual en USD + Payment Link con cantidad fija.
 *
 * La clave se lee SOLO de la variable de entorno STRIPE_SECRET_KEY.
 * Con una clave live se niega a ejecutar salvo que se pase --live.
 *
 * Uso (Node >= 23, ejecuta TypeScript sin compilar):
 *   node scripts/stripe/crear_servicio_recurrente.mts --solo-cuenta
 *   node scripts/stripe/crear_servicio_recurrente.mts \
 *     --nombre "Freedom + Ads — Camsmark Latam" \
 *     --descripcion "..." \
 *     --cliente "CAMSCOL SAS" --marca "Camsmark Latam" \
 *     --slug freedom_ads --precio-usd 250 \
 *     --nickname "Freedom + Ads mensual — Camsmark" \
 *     --redirect-url https://codigofresco.com/gracias \
 *     --mensaje "¡Gracias! Activamos Freedom + Ads en las próximas 24–48 h." \
 *     --cuenta-esperada acct_XXXXXXXX
 *
 * Si --redirect-url no responde 2xx/3xx, el Payment Link usa --mensaje
 * como confirmación alojada por Stripe.
 */
import { parseArgs } from "node:util";
import { randomUUID } from "node:crypto";

const API = "https://api.stripe.com/v1";

type Params = Record<string, unknown>;
// Respuesta JSON de Stripe: se accede de forma dinámica a campos conocidos.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type StripeObj = Record<string, any>;

function fail(msg: string): never {
  console.error(`Error: ${msg}`);
  process.exit(1);
}

/** Codifica objetos anidados al formato de formulario de Stripe (a[b][0][c]=x). */
function encode(params: Params, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (Array.isArray(v)) {
      v.forEach((item, i) => {
        if (typeof item === "object") encode(item as Params, `${key}[${i}]`, out);
        else out.append(`${key}[${i}]`, String(item));
      });
    } else if (typeof v === "object") {
      encode(v as Params, key, out);
    } else {
      out.append(key, String(v));
    }
  }
  return out;
}

async function stripe<T = StripeObj>(
  key: string,
  method: "GET" | "POST",
  path: string,
  params?: Params,
): Promise<T> {
  const headers: Record<string, string> = { Authorization: `Bearer ${key}` };
  let body: string | undefined;
  if (method === "POST") {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    headers["Idempotency-Key"] = randomUUID();
    body = encode(params ?? {}).toString();
  }
  const res = await fetch(`${API}${path}`, { method, headers, body });
  const json = (await res.json()) as StripeObj;
  if (!res.ok) {
    fail(`Stripe ${method} ${path} → ${res.status}: ${json?.error?.message ?? "sin detalle"}`);
  }
  return json as T;
}

async function urlResponde(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: "GET", redirect: "manual", signal: AbortSignal.timeout(15000) });
    return res.status >= 200 && res.status < 400;
  } catch {
    return false;
  }
}

const { values: a } = parseArgs({
  options: {
    nombre: { type: "string" },
    descripcion: { type: "string" },
    cliente: { type: "string" },
    marca: { type: "string" },
    slug: { type: "string" },
    "precio-usd": { type: "string" },
    nickname: { type: "string" },
    "redirect-url": { type: "string" },
    mensaje: { type: "string" },
    "cuenta-esperada": { type: "string" },
    live: { type: "boolean", default: false },
    "solo-cuenta": { type: "boolean", default: false },
  },
});

const key = process.env.STRIPE_SECRET_KEY?.trim();
if (!key) fail("STRIPE_SECRET_KEY no está definida en el entorno.");

const esTest = /^(sk|rk)_test_/.test(key);
const esLive = /^(sk|rk)_live_/.test(key);
if (!esTest && !esLive) fail("STRIPE_SECRET_KEY no tiene un prefijo válido (sk_/rk_ test o live).");
if (esLive && !a.live) fail("La clave es LIVE. Para ejecutar en producción pasa --live explícitamente.");
if (esTest && a.live) fail("Pasaste --live pero la clave es de TEST. Revisa STRIPE_SECRET_KEY.");
const modo = esLive ? "live" : "test";

const cuenta = await stripe(key, "GET", "/account");
const nombreCuenta =
  cuenta.settings?.dashboard?.display_name ?? cuenta.business_profile?.name ?? "(sin nombre)";
console.log(`Modo:   ${modo}`);
console.log(`Cuenta: ${nombreCuenta} (${cuenta.id})`);
if (a["cuenta-esperada"] && cuenta.id !== a["cuenta-esperada"]) {
  fail(`La cuenta es ${cuenta.id}, no ${a["cuenta-esperada"]}. No se crea nada.`);
}
if (esLive && !cuenta.charges_enabled) {
  fail("La cuenta no está activada para cobros reales (charges_enabled = false). No se crea nada.");
}
if (a["solo-cuenta"]) process.exit(0);

const requeridos = ["nombre", "descripcion", "cliente", "marca", "slug", "precio-usd", "nickname", "mensaje"] as const;
for (const r of requeridos) if (!a[r]) fail(`Falta el argumento --${r}.`);

const precio = Number(a["precio-usd"]!.replace(",", "."));
if (!Number.isFinite(precio) || precio <= 0) fail("--precio-usd debe ser un número positivo.");
const unitAmount = Math.round(precio * 100);

const producto = await stripe(key, "POST", "/products", {
  name: a.nombre,
  description: a.descripcion,
  metadata: { servicio: a.slug, cliente: a.cliente, marca: a.marca },
});

const price = await stripe(key, "POST", "/prices", {
  product: producto.id,
  unit_amount: unitAmount,
  currency: "usd",
  recurring: { interval: "month", interval_count: 1 },
  nickname: a.nickname,
  metadata: { servicio: a.slug, cliente: a.cliente },
});

const usarRedirect = a["redirect-url"] ? await urlResponde(a["redirect-url"]) : false;
const afterCompletion = usarRedirect
  ? { type: "redirect", redirect: { url: a["redirect-url"] } }
  : { type: "hosted_confirmation", hosted_confirmation: { custom_message: a.mensaje } };

const link = await stripe(key, "POST", "/payment_links", {
  line_items: [{ price: price.id, quantity: 1 }],
  billing_address_collection: "required",
  allow_promotion_codes: false,
  after_completion: afterCompletion,
  metadata: { servicio: a.slug, cliente: a.cliente },
  subscription_data: { metadata: { servicio: a.slug, cliente: a.cliente } },
});

console.log(`Producto:      ${producto.id}`);
console.log(`Precio:        ${price.id} (USD ${(unitAmount / 100).toFixed(2)}/mes)`);
console.log(`Payment Link:  ${link.id}`);
console.log(`URL:           ${link.url}`);
console.log(
  `Al completar:  ${usarRedirect ? `redirect → ${a["redirect-url"]}` : "mensaje de confirmación (hosted_confirmation)"}`,
);
