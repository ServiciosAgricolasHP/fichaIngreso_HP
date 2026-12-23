// Lo que el teléfono guarda de cada link, en localStorage:
//
// - el borrador de la ficha que se está llenando, sin las fotos: si el
//   navegador se cierra al abrir la cámara (pasa en teléfonos con poca
//   memoria), lo escrito sigue ahí;
// - las fichas enviadas desde este teléfono, con su `formId` y su `editKey`,
//   para corregirlas mientras la oficina no las revise. Un mismo teléfono
//   puede enviar la ficha de varias personas.
//
// Las fotos del carnet nunca se guardan en el teléfono. Cuando el link deja de
// servir, se borra todo lo suyo.

import { readStoredJson, writeStoredJson } from '../utils/browserStorage'

const draftKey = (token) => `fichaIngreso:${token}:draft`
const sentKey = (token) => `fichaIngreso:${token}:sent`

export const readDraft = (token) => readStoredJson(draftKey(token))

export const writeDraft = (token, form) => writeStoredJson(draftKey(token), form)

export const clearDraft = (token) => writeStoredJson(draftKey(token), null)

// Las fichas enviadas: `[{ formId, editKey, form, photos, sentAt }]`, la más
// nueva primero. `photos` dice qué fotos tiene la ficha (`{ front, back }`, sí
// o no), nunca las fotos.
export function readSent(token) {
  const list = readStoredJson(sentKey(token), [])
  return Array.isArray(list) ? list.filter((e) => e && typeof e.formId === 'string' && e.form) : []
}

// Guarda una ficha enviada, o la reemplaza si ya estaba. Devuelve la lista.
export function saveSent(token, entry) {
  const list = [entry, ...readSent(token).filter((e) => e.formId !== entry.formId)]
  writeStoredJson(sentKey(token), list)
  return list
}

export function removeSent(token, formId) {
  const list = readSent(token).filter((e) => e.formId !== formId)
  writeStoredJson(sentKey(token), list.length ? list : null)
  return list
}

export function forgetLink(token) {
  writeStoredJson(draftKey(token), null)
  writeStoredJson(sentKey(token), null)
}
