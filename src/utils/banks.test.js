import { describe, it, expect } from 'vitest'
import { cleanAccountNumber, isBankCode } from './banks'

describe('cleanAccountNumber', () => {
  it('deja solo los dígitos, sin los ceros de la izquierda', () => {
    expect(cleanAccountNumber('00-123-45678-09')).toBe('1234567809')
    expect(cleanAccountNumber(' 0001 2345 ')).toBe('12345')
  })

  it('devuelve vacío sin dígitos', () => {
    expect(cleanAccountNumber('')).toBe('')
    expect(cleanAccountNumber('000')).toBe('')
    expect(cleanAccountNumber(null)).toBe('')
  })
})

describe('isBankCode', () => {
  it('reconoce los códigos de la lista y no el efectivo', () => {
    expect(isBankCode('012')).toBe(true)
    expect(isBankCode('875')).toBe(true)
    expect(isBankCode('672')).toBe(true)
    expect(isBankCode('732')).toBe(true)
    expect(isBankCode('EFE')).toBe(false)
    expect(isBankCode('')).toBe(false)
  })
})
