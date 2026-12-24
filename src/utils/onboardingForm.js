// La ficha de ingreso en el teléfono: lo que se llena, lo que le falta antes
// de enviarla y lo que se manda a la función (`onboardingForm`, en
// `functions/onboarding.js` de TeRRaAdmin). Revisa lo mismo que la función,
// para avisar antes de enviar; la función vuelve a revisarlo todo.

import { normalizeRut, validateRut } from './rut'
import { CASH_BANK_CODE, ACCOUNT_TYPE_RUT, ACCOUNT_TYPES, cleanAccountNumber, isBankCode } from './banks'
import { SEXES, MARITAL_STATUSES, OTHER_NATIONALITY } from './personalData'
import { isoOfParts } from './dates'

// Cómo quiere recibir su sueldo: la Cuenta RUT del Banco Estado, otra cuenta
// o en efectivo.
export const PAY_METHODS = [
  { value: 'cuentaRut', label: 'Cuenta RUT (BancoEstado)' },
  { value: 'bank', label: 'Otra cuenta bancaria' },
  { value: 'cash', label: 'En efectivo' },
]

export const EMPTY_FORM = {
  name: '',
  rut: '',
  sex: '',
  birthDay: '',
  birthMonth: '',
  birthYear: '',
  nationality: '',
  nationalityOther: '',
  maritalStatus: '',
  address: '',
  commune: '',
  phone: '',
  email: '',
  pensionFund: '',
  healthInsurance: '',
  payMethod: '',
  bankCode: '',
  accountType: '',
  accountNumber: '',
  ownAccount: 'yes',
  holderName: '',
  holderRut: '',
  consent: false,
}

// El largo máximo de cada texto, el mismo de la función.
export const MAX_LENGTH = { name: 120, nationalityOther: 60, address: 200, commune: 80, email: 120, phone: 30, holderName: 120 }

// El orden de los campos en la pantalla: el primero con error es al que se va.
export const FIELD_ORDER = [
  'name', 'rut', 'sex', 'birthDate', 'nationality', 'nationalityOther', 'maritalStatus',
  'address', 'commune', 'phone', 'email', 'pensionFund', 'healthInsurance',
  'payMethod', 'bankCode', 'accountType', 'accountNumber', 'ownAccount', 'holderName', 'holderRut',
  'photoFront', 'photoBack', 'consent',
]

const MESSAGES = {
  name: 'Escribe tu nombre completo.',
  rutEmpty: 'Escribe tu RUT.',
  rut: 'El RUT no es válido: revisa los números y el dígito verificador.',
  sex: 'Elige una opción.',
  birthDateEmpty: 'Elige el día, el mes y el año.',
  birthDate: 'Esa fecha no existe.',
  nationality: 'Elige tu nacionalidad.',
  nationalityOther: 'Escribe tu nacionalidad.',
  maritalStatus: 'Elige tu estado civil.',
  address: 'Escribe tu dirección.',
  commune: 'Escribe tu comuna.',
  phone: 'El teléfono tiene que tener entre 8 y 15 números.',
  email: 'El correo no es válido.',
  pensionFund: 'Elige tu AFP.',
  healthInsurance: 'Elige Fonasa o tu Isapre.',
  payMethod: 'Elige cómo quieres recibir tu sueldo.',
  bankCode: 'Elige el banco.',
  accountType: 'Elige el tipo de cuenta.',
  accountNumber: 'Escribe el número de cuenta.',
  accountNumberLong: 'El número de cuenta es demasiado largo.',
  ownAccount: 'Elige una opción.',
  holderName: 'Escribe el nombre de la persona dueña de la cuenta.',
  holderRut: 'El RUT de la persona dueña de la cuenta no es válido.',
  holderRutOwn: 'Ese es tu RUT: si la cuenta es tuya, elige "Sí".',
  photoFront: 'Falta la foto del frente del carnet.',
  photoBack: 'Falta la foto del reverso del carnet.',
  consent: 'Para enviar tu ficha tienes que aceptar.',
}

const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Lo que le falta o tiene mal la ficha, por campo: `{ rut: "…" }`. Vacío si se
// puede enviar. Al corregir una ficha ya enviada las fotos son opcionales.
export function fieldErrors(form, photos, { correcting = false, today }) {
  const e = {}
  if (clean(form.name).length < 3) e.name = MESSAGES.name
  const rut = normalizeRut(form.rut)
  if (!rut) e.rut = MESSAGES.rutEmpty
  else if (!validateRut(rut)) e.rut = MESSAGES.rut
  if (!SEXES.some((s) => s.value === form.sex)) e.sex = MESSAGES.sex
  if (!form.birthDay || !form.birthMonth || !form.birthYear) e.birthDate = MESSAGES.birthDateEmpty
  else {
    const birth = isoOfParts(form.birthDay, form.birthMonth, form.birthYear)
    if (!birth || birth > today) e.birthDate = MESSAGES.birthDate
  }
  if (!form.nationality) e.nationality = MESSAGES.nationality
  else if (form.nationality === OTHER_NATIONALITY && !clean(form.nationalityOther)) e.nationalityOther = MESSAGES.nationalityOther
  if (!MARITAL_STATUSES.includes(form.maritalStatus)) e.maritalStatus = MESSAGES.maritalStatus
  if (!clean(form.address)) e.address = MESSAGES.address
  if (!clean(form.commune)) e.commune = MESSAGES.commune
  const phoneDigits = String(form.phone ?? '').replace(/\D/g, '')
  if (phoneDigits.length < 8 || phoneDigits.length > 15) e.phone = MESSAGES.phone
  if (clean(form.email) && !EMAIL_RE.test(clean(form.email))) e.email = MESSAGES.email
  if (!form.pensionFund) e.pensionFund = MESSAGES.pensionFund
  if (!form.healthInsurance) e.healthInsurance = MESSAGES.healthInsurance

  if (!PAY_METHODS.some((m) => m.value === form.payMethod)) e.payMethod = MESSAGES.payMethod
  if (form.payMethod === 'bank') {
    if (!isBankCode(form.bankCode)) e.bankCode = MESSAGES.bankCode
    if (!ACCOUNT_TYPES.some((t) => t.value === form.accountType)) e.accountType = MESSAGES.accountType
    const number = cleanAccountNumber(form.accountNumber)
    if (!number) e.accountNumber = MESSAGES.accountNumber
    else if (number.length > 20) e.accountNumber = MESSAGES.accountNumberLong
  }
  if (form.payMethod === 'bank' || form.payMethod === 'cuentaRut') {
    if (form.ownAccount !== 'yes' && form.ownAccount !== 'no') e.ownAccount = MESSAGES.ownAccount
    if (form.ownAccount === 'no') {
      if (!clean(form.holderName)) e.holderName = MESSAGES.holderName
      const holderRut = normalizeRut(form.holderRut)
      if (!validateRut(holderRut)) e.holderRut = MESSAGES.holderRut
      else if (rut && holderRut === rut) e.holderRut = MESSAGES.holderRutOwn
    }
  }

  if (!correcting && !photos?.front) e.photoFront = MESSAGES.photoFront
  if (!correcting && !photos?.back) e.photoBack = MESSAGES.photoBack
  if (form.consent !== true) e.consent = MESSAGES.consent
  return e
}

export const firstErrorField = (errors) => FIELD_ORDER.find((key) => errors[key])

// El id en la página del campo `key`: a ese se lleva a la persona cuando tiene
// un error.
export const fieldId = (key) => `f-${key}`

// El banco como lo pide la función: `{ code, type, number, paymentRut,
// holderName }`. En efectivo, solo el código; la Cuenta RUT no lleva banco ni
// número.
function bankOf(form, rut) {
  if (form.payMethod === 'cash') return { code: CASH_BANK_CODE }
  const own = form.ownAccount !== 'no'
  const paymentRut = own ? rut : normalizeRut(form.holderRut)
  const holderName = own ? '' : clean(form.holderName)
  if (form.payMethod === 'cuentaRut') return { type: ACCOUNT_TYPE_RUT, paymentRut, holderName }
  return { code: form.bankCode, type: Number(form.accountType), number: cleanAccountNumber(form.accountNumber), paymentRut, holderName }
}

// Los datos de la persona como los pide la función (`form` del POST).
export function payloadOf(form) {
  const rut = normalizeRut(form.rut)
  return {
    name: clean(form.name),
    rut,
    sex: form.sex,
    nationality: form.nationality === OTHER_NATIONALITY ? clean(form.nationalityOther) : form.nationality,
    birthDate: isoOfParts(form.birthDay, form.birthMonth, form.birthYear),
    maritalStatus: form.maritalStatus,
    address: clean(form.address),
    commune: clean(form.commune),
    phone: clean(form.phone),
    email: clean(form.email),
    pensionFund: form.pensionFund,
    healthInsurance: form.healthInsurance,
    bank: bankOf(form, rut),
  }
}

// El campo de la pantalla que corresponde al que la función dice que está
// mal, o vacío si no es uno que la persona pueda corregir.
const SERVER_FIELDS = {
  name: 'name',
  rut: 'rut',
  sex: 'sex',
  birthDate: 'birthDate',
  nationality: 'nationality',
  maritalStatus: 'maritalStatus',
  address: 'address',
  commune: 'commune',
  phone: 'phone',
  email: 'email',
  pensionFund: 'pensionFund',
  healthInsurance: 'healthInsurance',
  bank: 'payMethod',
  'bank.code': 'bankCode',
  'bank.number': 'accountNumber',
  'bank.paymentRut': 'holderRut',
  'bank.holderName': 'holderName',
  photos: 'photoFront',
  'photos.front': 'photoFront',
  'photos.back': 'photoBack',
  consent: 'consent',
}

// El error de un campo que rechazó la función: `{ campo: "mensaje" }`, o vacío.
export function serverFieldError(serverField, form) {
  if (serverField === 'bank.type') {
    return form.payMethod === 'bank' ? { accountType: MESSAGES.accountType } : { payMethod: MESSAGES.payMethod }
  }
  if (serverField === 'nationality' && form.nationality === OTHER_NATIONALITY) return { nationalityOther: MESSAGES.nationalityOther }
  if (serverField === 'photos') return { photoFront: MESSAGES.photoFront }
  const field = SERVER_FIELDS[serverField]
  if (!field) return {}
  const photo = { photoFront: 'La foto del frente no se pudo leer. Tómala de nuevo.', photoBack: 'La foto del reverso no se pudo leer. Tómala de nuevo.' }
  return { [field]: photo[field] ?? MESSAGES[field] }
}

// El primer nombre, para saludar.
export const firstNameOf = (name) => clean(name).split(' ')[0] ?? ''
