import { describe, it, expect } from 'vitest'
import { linkProblemText, canRetryLink, submitErrorText } from './apiMessages'

describe('linkProblemText', () => {
  it('explica cada problema del link', () => {
    expect(linkProblemText('expired')).toMatch(/venció/)
    expect(linkProblemText('revoked')).toMatch(/ya no está activo/)
    expect(linkProblemText('closed')).toMatch(/se cerró/)
  })

  it('un error desconocido pide revisar la señal', () => {
    expect(linkProblemText('internal')).toMatch(/Revisa la señal/)
  })
})

describe('canRetryLink', () => {
  it('no reintenta un link que no existe o ya no sirve', () => {
    expect(canRetryLink('notFound')).toBe(false)
    expect(canRetryLink('expired')).toBe(false)
  })

  it('reintenta lo que puede ser pasajero', () => {
    expect(canRetryLink('tooManyRequests')).toBe(true)
    expect(canRetryLink('internal')).toBe(true)
  })
})

describe('submitErrorText', () => {
  it('explica cada rechazo del envío', () => {
    expect(submitErrorText('full')).toMatch(/cupos/)
    expect(submitErrorText('resolved')).toMatch(/ya revisó/)
    expect(submitErrorText('photosFailed')).toMatch(/las fotos del carnet no/)
  })

  it('un link que dejó de servir se explica igual que al abrirlo', () => {
    expect(submitErrorText('expired')).toBe(linkProblemText('expired'))
  })

  it('un error desconocido asegura que no se pierde lo escrito', () => {
    expect(submitErrorText('internal')).toMatch(/no se pierde/)
  })
})
