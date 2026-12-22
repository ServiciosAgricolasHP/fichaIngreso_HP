import { describe, it, expect, beforeEach } from 'vitest'
import { readDraft, writeDraft, clearDraft, readSent, saveSent, removeSent, forgetLink } from './savedForms'

// Un localStorage en memoria: los tests corren en Node, que no lo trae.
function fakeStorage() {
  const map = new Map()
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    get length() {
      return map.size
    },
    key: (i) => [...map.keys()][i] ?? null,
  }
}

const entry = (formId, name) => ({ formId, editKey: `k${formId}`, form: { name }, sentAt: '2026-12-22T12:00:00.000Z' })

beforeEach(() => {
  globalThis.localStorage = fakeStorage()
})

describe('borrador', () => {
  it('se guarda por link y se borra sin dejar nada', () => {
    writeDraft('tokenA', { name: 'Rosa' })
    expect(readDraft('tokenA')).toEqual({ name: 'Rosa' })
    expect(readDraft('tokenB')).toBeNull()
    clearDraft('tokenA')
    expect(readDraft('tokenA')).toBeNull()
    expect(localStorage.length).toBe(0)
  })
})

describe('fichas enviadas', () => {
  it('guarda la más nueva primero y reemplaza la misma ficha', () => {
    saveSent('t', entry('a', 'Rosa'))
    saveSent('t', entry('b', 'Carla'))
    expect(readSent('t').map((e) => e.formId)).toEqual(['b', 'a'])
    saveSent('t', { ...entry('a', 'Rosa'), editKey: 'nueva' })
    const list = readSent('t')
    expect(list.map((e) => e.formId)).toEqual(['a', 'b'])
    expect(list[0].editKey).toBe('nueva')
  })

  it('borrar la última deja el teléfono limpio', () => {
    saveSent('t', entry('a', 'Rosa'))
    expect(removeSent('t', 'a')).toEqual([])
    expect(localStorage.length).toBe(0)
  })

  it('ignora lo guardado que no es una lista de fichas', () => {
    localStorage.setItem('fichaIngreso:t:sent', '{"no":"lista"}')
    expect(readSent('t')).toEqual([])
    localStorage.setItem('fichaIngreso:t:sent', '[null, {"formId": 3}, {"formId": "a", "form": {}}]')
    expect(readSent('t').map((e) => e.formId)).toEqual(['a'])
  })

  it('olvidar el link borra el borrador y las enviadas', () => {
    writeDraft('t', { name: 'Rosa' })
    saveSent('t', entry('a', 'Rosa'))
    writeDraft('otro', { name: 'Carla' })
    forgetLink('t')
    expect(readDraft('t')).toBeNull()
    expect(readSent('t')).toEqual([])
    expect(readDraft('otro')).toEqual({ name: 'Carla' })
  })
})
