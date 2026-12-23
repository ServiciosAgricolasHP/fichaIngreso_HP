// Lo que se le dice a la persona según lo que contestó la función. Nunca el
// código tal cual ni un mensaje en inglés.

const ASK_SUPERVISOR = 'Pídele uno nuevo a tu supervisor.'

const LINK = {
  missing: 'Este link no está completo. Ábrelo de nuevo desde el mensaje que te llegó o pídele otro a tu supervisor.',
  invalid: 'Este link no existe. Revisa que esté completo o pídele otro a tu supervisor.',
  notFound: 'Este link no existe. Revisa que esté completo o pídele otro a tu supervisor.',
  revoked: `Este link ya no está activo. ${ASK_SUPERVISOR}`,
  expired: `Este link venció. ${ASK_SUPERVISOR}`,
  closed: 'Esta contratación ya se cerró. Si todavía tienes que enviar tu ficha, habla con tu supervisor.',
  tooManyRequests: 'Hay muchas personas abriendo la ficha a la vez. Espera un minuto y vuelve a intentar.',
}

// Los problemas del link que no se arreglan reintentando: lo guardado en el
// teléfono para ese link ya no sirve.
export const DEAD_LINK = ['missing', 'invalid', 'notFound', 'revoked', 'expired', 'closed']

export const linkProblemText = (code) => LINK[code] ?? 'No se pudo abrir la ficha. Revisa la señal y vuelve a intentar.'

export const canRetryLink = (code) => !DEAD_LINK.includes(code)

const SUBMIT = {
  full: 'Este link ya completó sus cupos. Pídele otro a tu supervisor.',
  resolved: 'La oficina ya revisó esta ficha y no se puede cambiar desde aquí. Si hay algo que corregir, avísale a tu supervisor.',
  rutTaken: 'Ya hay otra ficha con ese RUT en este link. Si es la tuya, corrígela desde el teléfono con que la enviaste o avísale a tu supervisor.',
  badKey: 'Tu ficha anterior ya no se puede corregir desde este teléfono. Revisa tus datos y aprieta "Enviar" para mandarla de nuevo.',
  photosFailed: 'Tus datos llegaron, pero las fotos del carnet no. Aprieta "Enviar" otra vez.',
  tooLarge: 'Las fotos pesan demasiado. Tómalas de nuevo.',
  tooManyRequests: 'Hay muchas personas enviando a la vez. Espera un minuto y vuelve a intentar.',
  invalid: 'Revisa lo marcado en rojo.',
}

export function submitErrorText(code) {
  if (LINK[code] && DEAD_LINK.includes(code)) return LINK[code]
  return SUBMIT[code] ?? 'No se pudo enviar la ficha. Vuelve a intentar en un rato: lo que escribiste no se pierde.'
}
