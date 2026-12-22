// El motivo de un error en palabras de la app, para un aviso. Un mensaje en
// español (los que lanza la app) va tal cual; uno del navegador se traduce por
// su nombre, y cualquier otro pasa a `fallback`, con el original en la consola.
//
// Adaptado de `src/utils/errorText.js` de TeRRaAdmin, sin los códigos de
// Firebase: esta página no lo usa.

const BROWSER = {
  NotAllowedError: 'El navegador no dio permiso. Vuelve a intentar.',
  QuotaExceededError: 'El teléfono se quedó sin espacio para guardar.',
  AbortError: 'Se canceló antes de terminar.',
}

const ENGLISH =
  /\b(the|is|are|was|cannot|not|failed|unable|invalid|must|of|to|undefined|null|missing|expected|unexpected|required|with|for|from|has|have|been|does|request|network|timeout)\b/i
const SPANISH = /[¿¡áéíóúñ]|\b(el|la|los|las|del|que|una|para|sin|hay|puede|ya|se|no|al|un|de|en|con|por|su|lo)\b/i

export function errorText(err, fallback = 'Ocurrió un error inesperado. Vuelve a intentar.') {
  if (BROWSER[err?.name]) return BROWSER[err.name]
  const message = String(err?.message ?? err ?? '').trim()
  if (message && !ENGLISH.test(message) && SPANISH.test(message)) return message
  if (err) console.error(err)
  return fallback
}
