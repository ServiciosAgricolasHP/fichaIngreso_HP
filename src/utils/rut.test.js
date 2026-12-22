import { describe, it, expect } from 'vitest'
import { normalizeRut, validateRut, formatRutForDisplay, rutInput } from './rut'

describe('normalizeRut', () => {
  it('quita puntos y espacios, pasa a mayúsculas y pone el guion si falta', () => {
    expect(normalizeRut('12.345.678-5')).toBe('12345678-5')
    expect(normalizeRut(' 12345678k ')).toBe('12345678-K')
    expect(normalizeRut('123456785')).toBe('12345678-5')
  })

  it('quita el cero de la izquierda', () => {
    expect(normalizeRut('07.337.750-1')).toBe('7337750-1')
  })

  it('devuelve vacío sin valor', () => {
    expect(normalizeRut('')).toBe('')
    expect(normalizeRut(null)).toBe('')
  })
})

describe('validateRut', () => {
  it('acepta un RUT con su dígito verificador', () => {
    expect(validateRut('12.345.678-5')).toBe(true)
    expect(validateRut('11.111.111-1')).toBe(true)
  })

  it('rechaza un dígito verificador que no calza', () => {
    expect(validateRut('12.345.678-9')).toBe(false)
  })

  it('acepta la K', () => {
    expect(validateRut('10.000.013-K')).toBe(true)
  })

  it('acepta el identificador de un extranjero', () => {
    expect(validateRut('123456789-B')).toBe(true)
    expect(validateRut('1234567-H')).toBe(true)
  })

  it('rechaza lo que no es un RUT', () => {
    expect(validateRut('')).toBe(false)
    expect(validateRut('abc')).toBe(false)
    expect(validateRut('5')).toBe(false)
  })
})

describe('formatRutForDisplay', () => {
  it('pone los puntos', () => {
    expect(formatRutForDisplay('12345678-5')).toBe('12.345.678-5')
    expect(formatRutForDisplay('7337750-1')).toBe('7.337.750-1')
  })
})

describe('rutInput', () => {
  it('arma el RUT con puntos y guion mientras se escribe', () => {
    expect(rutInput('1')).toBe('1')
    expect(rutInput('12')).toBe('1-2')
    expect(rutInput('1234')).toBe('123-4')
    expect(rutInput('123456785')).toBe('12.345.678-5')
  })

  it('deja la K solo al final', () => {
    expect(rutInput('10000013k')).toBe('10.000.013-K')
    expect(rutInput('1k2')).toBe('1-2')
    expect(rutInput('k')).toBe('')
  })

  it('limpia lo que se pega', () => {
    expect(rutInput('12.345.678-5')).toBe('12.345.678-5')
    expect(rutInput(' 12 345 678 - 5 ')).toBe('12.345.678-5')
  })

  it('no pasa de 8 números antes del guion', () => {
    expect(rutInput('1234567890')).toBe('12.345.678-0')
  })
})
