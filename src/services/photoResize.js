// Achica una foto del carnet en el teléfono antes de enviarla: JPEG con el lado
// más largo en `PHOTO_MAX_SIDE`, y baja la calidad hasta quedar bajo el tope.
// El navegador endereza la foto según cómo se sostuvo el teléfono.

import { PHOTO_MAX_SIDE, PHOTO_MAX_BYTES, JPEG_QUALITIES, fitWithin, dataUrlBytes } from '../utils/photoSize'

async function decode(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(file, { imageOrientation: 'from-image' })
    } catch {
      // Algunos navegadores no aceptan la opción: se lee con una imagen.
    }
  }
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    return img
  } finally {
    URL.revokeObjectURL(url)
  }
}

// El data URL de la foto achicada. Lanza con un mensaje en español si no es una
// imagen que el navegador sepa leer.
export async function resizePhoto(file) {
  if (!file?.type?.startsWith('image/')) throw new Error('El archivo no es una foto. Elige una foto del carnet.')
  let image
  try {
    image = await decode(file)
  } catch (err) {
    throw new Error('No se pudo leer la foto. Tómala de nuevo o elige otra.', { cause: err })
  }
  const sourceWidth = image.width || image.naturalWidth
  const sourceHeight = image.height || image.naturalHeight
  const { width, height } = fitWithin(sourceWidth, sourceHeight, PHOTO_MAX_SIDE)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, width, height)
  ctx.drawImage(image, 0, 0, width, height)
  image.close?.()
  for (const quality of JPEG_QUALITIES) {
    const dataUrl = canvas.toDataURL('image/jpeg', quality)
    if (dataUrlBytes(dataUrl) <= PHOTO_MAX_BYTES) return dataUrl
  }
  throw new Error('La foto pesa demasiado. Tómala de nuevo, más de cerca.')
}
