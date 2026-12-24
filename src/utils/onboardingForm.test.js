import { describe, it, expect } from 'vitest'
import { EMPTY_FORM, fieldErrors, firstErrorField, payloadOf, serverFieldError, firstNameOf } from './onboardingForm'

const TODAY = '2026-12-22'
const PHOTOS = { front: 'data:image/jpeg;base64,AAA', back: 'data:image/jpeg;base64,BBB' }

// Una ficha completa con datos inventados.
const FULL = {
  ...EMPTY_FORM,
  name: 'Rosa Inventada Prueba',
  rut: '12.345.678-5',
  sex: 'female',
  birthDay: '5',
  birthMonth: '3',
  birthYear: '1990',
  nationality: 'Chilena',
  maritalStatus: 'single',
  address: 'Calle Falsa 123',
  commune: 'Rancagua',
  phone: '+56 9 1234 5678',
  pensionFund: 'Modelo',
  healthInsurance: 'Fonasa',
  payMethod: 'cuentaRut',
  consent: true,
}

describe('fieldErrors', () => {
  it('una ficha completa se puede enviar', () => {
    expect(fieldErrors(FULL, PHOTOS, { today: TODAY })).toEqual({})
  })

  it('una ficha vacía marca todo lo obligatorio, y el correo no', () => {
    const errors = fieldErrors(EMPTY_FORM, {}, { today: TODAY })
    expect(Object.keys(errors).sort()).toEqual([
      'address', 'birthDate', 'commune', 'consent', 'healthInsurance', 'maritalStatus', 'name',
      'nationality', 'payMethod', 'pensionFund', 'phone', 'photoBack', 'photoFront', 'rut', 'sex',
    ])
  })

  it('revisa el dígito verificador del RUT', () => {
    expect(fieldErrors({ ...FULL, rut: '12.345.678-9' }, PHOTOS, { today: TODAY }).rut).toMatch(/no es válido/)
  })

  it('rechaza una fecha que no existe o que todavía no llega', () => {
    expect(fieldErrors({ ...FULL, birthDay: '31', birthMonth: '2' }, PHOTOS, { today: TODAY }).birthDate).toBe('Esa fecha no existe.')
    expect(fieldErrors({ ...FULL, birthYear: '2027' }, PHOTOS, { today: TODAY }).birthDate).toBe('Esa fecha no existe.')
  })

  it('otra nacionalidad pide escribirla', () => {
    const errors = fieldErrors({ ...FULL, nationality: 'other' }, PHOTOS, { today: TODAY })
    expect(errors.nationalityOther).toBe('Escribe tu nacionalidad.')
    expect(fieldErrors({ ...FULL, nationality: 'other', nationalityOther: 'Ecuatoriana' }, PHOTOS, { today: TODAY })).toEqual({})
  })

  it('el teléfono va de 8 a 15 números', () => {
    expect(fieldErrors({ ...FULL, phone: '1234567' }, PHOTOS, { today: TODAY }).phone).toBeDefined()
    expect(fieldErrors({ ...FULL, phone: '9 1234 5678' }, PHOTOS, { today: TODAY }).phone).toBeUndefined()
  })

  it('el correo es opcional, pero si viene tiene que ser válido', () => {
    expect(fieldErrors({ ...FULL, email: 'rosa@' }, PHOTOS, { today: TODAY }).email).toBe('El correo no es válido.')
    expect(fieldErrors({ ...FULL, email: 'rosa@ejemplo.cl' }, PHOTOS, { today: TODAY }).email).toBeUndefined()
  })

  it('otra cuenta pide el banco, el tipo y el número', () => {
    const errors = fieldErrors({ ...FULL, payMethod: 'bank' }, PHOTOS, { today: TODAY })
    expect(errors).toMatchObject({ bankCode: expect.any(String), accountType: expect.any(String), accountNumber: expect.any(String) })
    const ok = { ...FULL, payMethod: 'bank', bankCode: '001', accountType: '0', accountNumber: '00-123-456' }
    expect(fieldErrors(ok, PHOTOS, { today: TODAY })).toEqual({})
  })

  it('el efectivo no pide cuenta ni titular', () => {
    expect(fieldErrors({ ...FULL, payMethod: 'cash', ownAccount: 'no' }, PHOTOS, { today: TODAY })).toEqual({})
  })

  it('una cuenta de otra persona pide su nombre y su RUT, que no puede ser el propio', () => {
    const other = { ...FULL, ownAccount: 'no' }
    expect(fieldErrors(other, PHOTOS, { today: TODAY })).toMatchObject({ holderName: expect.any(String), holderRut: expect.any(String) })
    const own = fieldErrors({ ...other, holderName: 'Carla Inventada', holderRut: '12345678-5' }, PHOTOS, { today: TODAY })
    expect(own.holderRut).toMatch(/Ese es tu RUT/)
    expect(fieldErrors({ ...other, holderName: 'Carla Inventada', holderRut: '11.111.111-1' }, PHOTOS, { today: TODAY })).toEqual({})
  })

  it('al corregir, las fotos son opcionales', () => {
    expect(fieldErrors(FULL, {}, { today: TODAY, correcting: true })).toEqual({})
    expect(fieldErrors(FULL, { front: PHOTOS.front }, { today: TODAY })).toEqual({ photoBack: expect.any(String) })
  })
})

describe('firstErrorField', () => {
  it('devuelve el primero según el orden de la pantalla', () => {
    expect(firstErrorField({ consent: 'x', phone: 'y', rut: 'z' })).toBe('rut')
    expect(firstErrorField({})).toBeUndefined()
  })
})

describe('payloadOf', () => {
  it('arma los datos como los pide la función', () => {
    expect(payloadOf({ ...FULL, name: '  Rosa   Inventada  ', email: ' rosa@ejemplo.cl ' })).toEqual({
      name: 'Rosa Inventada',
      rut: '12345678-5',
      sex: 'female',
      nationality: 'Chilena',
      birthDate: '1990-03-05',
      maritalStatus: 'single',
      address: 'Calle Falsa 123',
      commune: 'Rancagua',
      phone: '+56 9 1234 5678',
      email: 'rosa@ejemplo.cl',
      pensionFund: 'Modelo',
      healthInsurance: 'Fonasa',
      bank: { type: 3, paymentRut: '12345678-5', holderName: '' },
    })
  })

  it('manda la nacionalidad escrita a mano', () => {
    expect(payloadOf({ ...FULL, nationality: 'other', nationalityOther: ' Ecuatoriana ' }).nationality).toBe('Ecuatoriana')
  })

  it('otra cuenta lleva el banco, el tipo y el número limpio', () => {
    const bank = payloadOf({ ...FULL, payMethod: 'bank', bankCode: '001', accountType: '1', accountNumber: '00-123-456' }).bank
    expect(bank).toEqual({ code: '001', type: 1, number: '123456', paymentRut: '12345678-5', holderName: '' })
  })

  it('una cuenta de otra persona lleva su RUT y su nombre', () => {
    const bank = payloadOf({ ...FULL, ownAccount: 'no', holderName: 'Carla Inventada', holderRut: '11.111.111-1' }).bank
    expect(bank).toEqual({ type: 3, paymentRut: '11111111-1', holderName: 'Carla Inventada' })
  })

  it('en efectivo, solo el código', () => {
    expect(payloadOf({ ...FULL, payMethod: 'cash', ownAccount: 'no', holderName: 'X' }).bank).toEqual({ code: 'EFE' })
  })
})

describe('serverFieldError', () => {
  it('lleva el campo de la función al de la pantalla', () => {
    expect(serverFieldError('bank.number', FULL)).toEqual({ accountNumber: 'Escribe el número de cuenta.' })
    expect(serverFieldError('bank.paymentRut', FULL)).toHaveProperty('holderRut')
    expect(serverFieldError('photos.back', FULL)).toHaveProperty('photoBack')
    expect(serverFieldError('photos', FULL)).toEqual({ photoFront: 'Falta la foto del frente del carnet.' })
  })

  it('el tipo de cuenta apunta al tipo o a la forma de pago', () => {
    expect(serverFieldError('bank.type', { ...FULL, payMethod: 'bank' })).toHaveProperty('accountType')
    expect(serverFieldError('bank.type', FULL)).toHaveProperty('payMethod')
  })

  it('la nacionalidad escrita a mano apunta a su campo', () => {
    expect(serverFieldError('nationality', { ...FULL, nationality: 'other' })).toHaveProperty('nationalityOther')
  })

  it('lo que la persona no puede corregir no marca ningún campo', () => {
    expect(serverFieldError('link', FULL)).toEqual({})
    expect(serverFieldError('editKey', FULL)).toEqual({})
  })
})

describe('firstNameOf', () => {
  it('devuelve el primer nombre', () => {
    expect(firstNameOf('  Rosa Inventada ')).toBe('Rosa')
    expect(firstNameOf('')).toBe('')
  })
})
