// Fechas del formulario: la de hoy, la de nacimiento en tres listas (día, mes
// y año) y cómo se muestran.

// La fecha de hoy (`YYYY-MM-DD`) en la hora del teléfono, no en UTC: en Chile
// desde las 20 o 21 h `toISOString` ya da el día siguiente.
export function localIsoDate(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// `YYYY-MM-DD` → `dd/mm/aaaa`. Lo que no es una fecha queda tal cual.
export function displayDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso ?? ''))
  return match ? `${match[3]}/${match[2]}/${match[1]}` : String(iso ?? '')
}

export const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

// La fecha de las tres listas (`day`, `month` de 1 a 12, `year`), o vacío si
// falta una o la fecha no existe (31 de febrero).
export function isoOfParts(day, month, year) {
  const d = Number(day)
  const m = Number(month)
  const y = Number(year)
  if (!d || !m || !y) return ''
  const date = new Date(Date.UTC(y, m - 1, d))
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return ''
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

// Los años que ofrece la fecha de nacimiento, del más nuevo al más viejo: de
// 14 a 80 años atrás.
export function birthYears(today) {
  const year = Number(String(today).slice(0, 4))
  return Array.from({ length: 67 }, (_, i) => year - 14 - i)
}
