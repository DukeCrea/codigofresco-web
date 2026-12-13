/**
 * Compatibilidad para los navegadores mínimos de Next 16: Chrome/Edge/Firefox
 * 111 y Safari 16.4. Los demás métodos del módulo de Next ya son nativos allí.
 * URL.canParse llegó después: conserva el fallback original de Next.
 * scripts/check-modern-polyfills.mjs bloquea el build si cambia el original.
 */
if (!("canParse" in URL)) {
  URL.canParse = function (url, base) {
    try {
      return !!new URL(url, base);
    } catch {
      return false;
    }
  };
}
