import { useState } from 'react'
import { sendForm } from '../../services/onboardingApi'
import { readDraft, writeDraft, clearDraft, saveSent } from '../../services/savedForms'
import { attempt } from '../../utils/attempt'
import { errorText } from '../../utils/errorText'
import { submitErrorText } from '../../utils/apiMessages'
import { localIsoDate } from '../../utils/dates'
import { EMPTY_FORM, fieldErrors, firstErrorField, fieldId, payloadOf, serverFieldError } from '../../utils/onboardingForm'

const NO_ERRORS = {}
const NO_PHOTOS = { front: null, back: null }

// El error que se limpia al cambiar un campo: las tres listas de la fecha
// comparten el suyo.
const errorKeyOf = (key) => (key.startsWith('birth') ? 'birthDate' : key)

// Lleva la pantalla al campo con error y lo deja con el foco.
function goToField(key) {
  const el = document.getElementById(fieldId(key))
  if (!el) return
  el.scrollIntoView({ block: 'center', behavior: 'smooth' })
  el.focus({ preventScroll: true })
}

const entryOf = (keys, form) => ({ formId: keys.formId, editKey: keys.editKey, form, sentAt: new Date().toISOString() })

// La ficha que se está llenando: los campos, las fotos, los errores y el
// envío. Una ficha nueva guarda su borrador en el teléfono con cada cambio; al
// corregir una enviada (`entry`) parte de lo que se envió y manda su clave.
export default function useOnboardingForm({ token, entry, onSent }) {
  const [form, setForm] = useState(() => entry?.form ?? { ...EMPTY_FORM, ...readDraft(token) })
  const [photos, setPhotos] = useState(NO_PHOTOS)
  const [errors, setErrors] = useState(NO_ERRORS)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [keys, setKeys] = useState(() => (entry ? { formId: entry.formId, editKey: entry.editKey } : null))
  const correcting = keys !== null

  const set = (key, value) => {
    const next = { ...form, [key]: value }
    setForm(next)
    if (!correcting) writeDraft(token, next)
    const errorKey = errorKeyOf(key)
    if (errors[errorKey]) setErrors({ ...errors, [errorKey]: undefined })
  }

  const setPhoto = (side, dataUrl) => {
    setPhotos({ ...photos, [side]: dataUrl })
    const errorKey = side === 'front' ? 'photoFront' : 'photoBack'
    if (errors[errorKey]) setErrors({ ...errors, [errorKey]: undefined })
  }

  const showErrors = (found, message) => {
    setErrors(found)
    setNotice(message)
    goToField(firstErrorField(found))
  }

  const submit = async () => {
    if (busy) return
    const found = fieldErrors(form, photos, { correcting, today: localIsoDate() })
    if (firstErrorField(found)) {
      showErrors(found, 'Revisa lo marcado en rojo.')
      return
    }
    setBusy(true)
    setNotice('')
    setErrors(NO_ERRORS)
    const payload = { link: token, consent: true, form: payloadOf(form), photos, ...keys }
    const { value, error } = await attempt(() => sendForm(payload))
    setBusy(false)
    if (error) {
      setNotice(errorText(error))
      return
    }
    const { status, body } = value
    const code = String(body?.error ?? '')
    if (status === 200 && body?.formId) {
      const saved = entryOf(body, form)
      saveSent(token, saved)
      clearDraft(token)
      // `replaced` sin clave: ya había una ficha con ese RUT, enviada quizás
      // desde otro teléfono.
      onSent(saved, body.replaced === true && !correcting)
      return
    }
    if (code === 'photosFailed' && body?.formId) {
      // Los datos quedaron guardados: el próximo envío corrige esa ficha y
      // vuelve a mandar las fotos, que siguen en la pantalla.
      saveSent(token, entryOf(body, form))
      clearDraft(token)
      setKeys({ formId: body.formId, editKey: body.editKey })
      setNotice(submitErrorText(code))
      return
    }
    if (code === 'badKey') {
      setKeys(null)
      writeDraft(token, form)
    }
    const fieldError = code === 'invalid' ? serverFieldError(String(body?.field ?? ''), form) : NO_ERRORS
    if (firstErrorField(fieldError)) {
      showErrors(fieldError, submitErrorText(code))
      return
    }
    setNotice(submitErrorText(code))
  }

  return { form, set, photos, setPhoto, errors, notice, busy, correcting, submit }
}
