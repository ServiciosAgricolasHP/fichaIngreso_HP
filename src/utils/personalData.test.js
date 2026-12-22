import { describe, it, expect } from 'vitest'
import { maritalLabel, nationalityLabel, NATIONALITIES } from './personalData'

describe('maritalLabel', () => {
  it('dice el estado civil según el sexo', () => {
    expect(maritalLabel('single', 'male')).toBe('Soltero')
    expect(maritalLabel('single', 'female')).toBe('Soltera')
    expect(maritalLabel('widowed', 'female')).toBe('Viuda')
  })

  it('sin sexo usa la forma de TeRRa', () => {
    expect(maritalLabel('married', '')).toBe('Casado(a)')
  })

  it('el conviviente civil no cambia', () => {
    expect(maritalLabel('civilUnion', 'male')).toBe('Conviviente civil')
    expect(maritalLabel('civilUnion', 'female')).toBe('Conviviente civil')
  })

  it('devuelve vacío con un estado que no está', () => {
    expect(maritalLabel('otro', 'male')).toBe('')
  })
})

describe('nationalityLabel', () => {
  it('a un hombre le muestra la nacionalidad en masculino', () => {
    expect(nationalityLabel('Chilena', 'male')).toBe('Chileno')
    expect(nationalityLabel('Argentina', 'male')).toBe('Argentino')
  })

  it('a una mujer o sin sexo la deja como se guarda', () => {
    expect(nationalityLabel('Chilena', 'female')).toBe('Chilena')
    expect(nationalityLabel('Haitiana', '')).toBe('Haitiana')
  })

  it('todas las de la lista terminan en a', () => {
    for (const n of NATIONALITIES) expect(n.endsWith('a')).toBe(true)
  })
})
