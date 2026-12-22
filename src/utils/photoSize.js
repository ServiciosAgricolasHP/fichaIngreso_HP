// El tamaño de las fotos del carnet. La función acepta hasta 3 MB por foto; el
// teléfono las achica antes de enviarlas, y así suben rápido con poca señal.

// El lado más largo, en píxeles: alcanza para leer el carnet entero.
export const PHOTO_MAX_SIDE = 1600

// El tope de cada foto ya achicada, con margen bajo el de la función.
export const PHOTO_MAX_BYTES = 2.5 * 1024 * 1024

// Las calidades JPEG que se prueban, de mejor a peor, hasta quedar bajo el tope.
export const JPEG_QUALITIES = [0.82, 0.7, 0.55]

// El tamaño de la imagen achicada para que su lado más largo no pase de `max`,
// sin agrandarla.
export function fitWithin(width, height, max = PHOTO_MAX_SIDE) {
  const scale = Math.min(1, max / Math.max(width, height))
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) }
}

// Los bytes de la imagen que trae un data URL en base64.
export function dataUrlBytes(dataUrl) {
  const base64 = String(dataUrl ?? '').split(',')[1] ?? ''
  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0
  return Math.max(0, Math.floor((base64.length * 3) / 4) - padding)
}
