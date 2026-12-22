import { describe, it, expect } from 'vitest'
import { localIsoDate, displayDate, isoOfParts, birthYears } from './dates'

describe('localIsoDate', () => {
  it('usa la fecha local, no la de UTC', () => {
    expect(localIsoDate(new Date(2026, 11, 22, 23, 30))).toBe('2026-12-22')
    expect(localIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('displayDate', () => {
  it('muestra la fecha como dd/mm/aaaa', () => {
    expect(displayDate('2026-12-22')).toBe('22/12/2026')
  })

  it('deja tal cual lo que no es una fecha', () => {
    expect(displayDate('')).toBe('')
    expect(displayDate('mañana')).toBe('mañana')
  })
})

describe('isoOfParts', () => {
  it('arma la fecha de las tres listas', () => {
    expect(isoOfParts('5', '3', '1990')).toBe('1990-03-05')
    expect(isoOfParts(29, 2, 2000)).toBe('2000-02-29')
  })

  it('devuelve vacío si falta una parte', () => {
    expect(isoOfParts('', '3', '1990')).toBe('')
    expect(isoOfParts('5', '', '1990')).toBe('')
    expect(isoOfParts('5', '3', '')).toBe('')
  })

  it('devuelve vacío si la fecha no existe', () => {
    expect(isoOfParts('31', '2', '1990')).toBe('')
    expect(isoOfParts('29', '2', '2001')).toBe('')
  })
})

describe('birthYears', () => {
  it('va de 14 a 80 años atrás, del más nuevo al más viejo', () => {
    const years = birthYears('2026-12-22')
    expect(years[0]).toBe(2012)
    expect(years.at(-1)).toBe(1946)
  })
})
