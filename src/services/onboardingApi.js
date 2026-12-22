// La función que recibe las fichas (`onboardingForm`, en
// `functions/onboarding.js` de TeRRaAdmin). Contesta siempre un JSON: `{ status,
// body }`. Lo que lanza es un error de conexión, con su mensaje en español.
//
// El build publicado habla con la de producción; el servidor de desarrollo, con
// el emulador de functions de TeRRaAdmin. `VITE_ONBOARDING_URL` elige otra.

const PRODUCTION_URL = 'https://us-central1-arandanos-hp.cloudfunctions.net/onboardingForm'
const EMULATOR_URL = 'http://127.0.0.1:5001/demo-terra-test/us-central1/onboardingForm'
const FUNCTION_URL = import.meta.env.VITE_ONBOARDING_URL || (import.meta.env.DEV ? EMULATOR_URL : PRODUCTION_URL)

// Mirar el link es rápido; enviar la ficha con las dos fotos puede tardar con
// poca señal.
const INFO_TIMEOUT_MS = 20_000
const SEND_TIMEOUT_MS = 120_000

async function call(url, options, timeoutMs, slowMessage) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { ...options, signal: controller.signal, cache: 'no-store' })
    const body = await res.json().catch(() => ({ error: 'internal' }))
    return { status: res.status, body }
  } catch (err) {
    if (err?.name === 'AbortError') throw new Error(slowMessage, { cause: err })
    throw new Error('No se pudo conectar. Revisa la señal y vuelve a intentar: lo que escribiste no se pierde.', { cause: err })
  } finally {
    clearTimeout(timer)
  }
}

// La contratación del link: `{ employer, principal, jobTitle, workType,
// startDate, expiresOn, full }`, o `{ error }`.
export function fetchLinkInfo(token) {
  return call(
    `${FUNCTION_URL}?link=${encodeURIComponent(token)}`,
    { method: 'GET' },
    INFO_TIMEOUT_MS,
    'La señal está muy lenta y la ficha no alcanzó a abrir. Vuelve a intentar.',
  )
}

// Envía la ficha: `{ formId, editKey, replaced }`, o `{ error, field? }`.
export function sendForm(payload) {
  return call(
    FUNCTION_URL,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) },
    SEND_TIMEOUT_MS,
    'La señal está muy lenta y la ficha no alcanzó a enviarse. Busca mejor señal y vuelve a intentar: lo que escribiste no se pierde.',
  )
}
