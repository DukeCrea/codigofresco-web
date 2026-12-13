import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// El alias sustituye un módulo interno: una actualización obliga a revisar
// sus fallbacks y el mínimo de navegadores antes de permitir otro despliegue.
const upstream = readFileSync(new URL("../node_modules/next/dist/build/polyfills/polyfill-module.js", import.meta.url));
assert.equal(
  createHash("sha256").update(upstream).digest("hex"),
  "94c8008b70e41ac5b0360fd6f35ea7a59c20c6927aca7731ef8c6a3c26b9cddf",
  "Cambió el módulo de polyfills de Next. Revisar la compatibilidad antes de actualizar el hash.",
);
const next = JSON.parse(readFileSync(new URL("../node_modules/next/package.json", import.meta.url), "utf8"));
assert.equal(next.version, "16.4.6", "Revisar el mínimo de navegadores y el alias al actualizar Next.");

const source = readFileSync(new URL("../app/lib/modern-polyfills.js", import.meta.url), "utf8");
function BrowserURL(url, base) { return new URL(url, base); }
assert.equal("canParse" in BrowserURL, false);
runInNewContext(source, { URL: BrowserURL });
for (const args of [
  ["https://codigofresco.com"],
  ["/servicios", "https://codigofresco.com"],
  ["../contacto", "https://codigofresco.com/servicios/"],
  ["/sin-base"],
  ["https://"],
  ["https://codigofresco.com", "base inválida"],
  [undefined],
  [{ toString: () => "https://codigofresco.com" }],
]) {
  assert.equal(BrowserURL.canParse(...args), URL.canParse(...args));
}
const native = BrowserURL.canParse;
runInNewContext(source, { URL: BrowserURL });
assert.equal(BrowserURL.canParse, native, "No debe reemplazar una implementación existente.");
console.log("Polyfills: versión, módulo original, URL.canParse y preservación del método existente verificados.");
