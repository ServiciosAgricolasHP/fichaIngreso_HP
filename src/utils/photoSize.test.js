import { describe, it, expect } from 'vitest'
import { fitWithin, dataUrlBytes } from './photoSize'

describe('fitWithin', () => {
  it('achica el lado más largo hasta el máximo', () => {
    expect(fitWithin(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 })
    expect(fitWithin(3000, 4000, 1600)).toEqual({ width: 1200, height: 1600 })
  })

  it('no agranda una foto chica', () => {
    expect(fitWithin(800, 600, 1600)).toEqual({ width: 800, height: 600 })
  })
})

describe('dataUrlBytes', () => {
  it('cuenta los bytes de la imagen, sin el relleno', () => {
    expect(dataUrlBytes('data:image/jpeg;base64,AAAA')).toBe(3)
    expect(dataUrlBytes('data:image/jpeg;base64,AAA=')).toBe(2)
    expect(dataUrlBytes('data:image/jpeg;base64,AA==')).toBe(1)
  })

  it('devuelve cero sin imagen', () => {
    expect(dataUrlBytes('')).toBe(0)
    expect(dataUrlBytes(null)).toBe(0)
  })
})
