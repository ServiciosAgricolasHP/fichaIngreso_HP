// El RUT: cómo se escribe en el formulario, cómo se envía y si es válido.
//
// `normalizeRut`, `validateRut` y `formatRutForDisplay` copiados de
// `src/utils/rutUtils.js` de TeRRaAdmin. `normalizeRut` además pone el guion
// antes del dígito verificador si falta, como la función que recibe la ficha.

export function normalizeRut(value) {
  let rut = String(value ?? '').replace(/[.\s]/g, '').toUpperCase()
  if (rut.length > 1 && !rut.includes('-')) rut = `${rut.slice(0, -1)}-${rut.slice(-1)}`
  // El cero de la izquierda no cambia la persona: 07.337.750-1 y 7.337.750-1
  // son el mismo.
  return rut.replace(/^0+(?=\d+-)/, '')
}

function chileanDv(digits) {
  let sum = 0
  let mul = 2
  for (let i = digits.length - 1; i >= 0; i--) {
    sum += Number(digits[i]) * mul
    mul = mul === 7 ? 2 : mul + 1
  }
  const rest = 11 - (sum % 11)
  if (rest === 11) return '0'
  if (rest === 10) return 'K'
  return String(rest)
}

// Un RUT chileno con su dígito verificador, o el identificador de un
// extranjero (7 a 9 dígitos y -B o -H).
export function validateRut(value) {
  const rut = normalizeRut(value)
  if (/^\d{7,9}-[BH]$/.test(rut)) return true
  const chilean = /^(\d{1,8})-([0-9K])$/.exec(rut)
  return Boolean(chilean) && chileanDv(chilean[1]) === chilean[2]
}

export function formatRutForDisplay(value) {
  const rut = normalizeRut(value)
  const match = /^(\d+)-([0-9KBH])$/.exec(rut)
  if (!match) return rut
  return `${match[1].replace(/\B(?=(\d{3})+(?!\d))/g, '.')}-${match[2]}`
}

// Lo que muestra el campo mientras se escribe o se pega: solo números y la K
// del final, con puntos y guion ("123456785" → "12.345.678-5").
export function rutInput(value) {
  const chars = String(value ?? '').toUpperCase().replace(/[^0-9K]/g, '')
  if (chars.length < 2) return chars.replace(/K/g, '')
  const body = chars.slice(0, -1).replace(/K/g, '').slice(0, 8)
  const dv = chars.slice(-1)
  return `${body.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}-${dv}`
}
