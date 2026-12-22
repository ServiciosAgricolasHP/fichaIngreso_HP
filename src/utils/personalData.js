// Las listas de los datos personales, con los valores que guarda la ficha de
// TeRRa (`src/utils/workerPersonalData.js` de TeRRaAdmin). Lo que se muestra
// se dice según el sexo elegido; lo que se envía es siempre el valor guardado.

export const SEXES = [
  { value: 'male', label: 'Hombre' },
  { value: 'female', label: 'Mujer' },
]

// La forma de cada estado civil: sin sexo elegido, la de TeRRa ("Soltero(a)").
const MARITAL_FORMS = {
  single: ['Soltero', 'Soltera', 'Soltero(a)'],
  married: ['Casado', 'Casada', 'Casado(a)'],
  civilUnion: ['Conviviente civil', 'Conviviente civil', 'Conviviente civil'],
  divorced: ['Divorciado', 'Divorciada', 'Divorciado(a)'],
  widowed: ['Viudo', 'Viuda', 'Viudo(a)'],
}

export const MARITAL_STATUSES = Object.keys(MARITAL_FORMS)

const formIndex = (sex) => (sex === 'male' ? 0 : sex === 'female' ? 1 : 2)

export const maritalLabel = (status, sex) => MARITAL_FORMS[status]?.[formIndex(sex)] ?? ''

// Se guardan como en TeRRa ("Chilena"); a un hombre se le muestran en masculino.
export const NATIONALITIES = ['Chilena', 'Venezolana', 'Haitiana', 'Colombiana', 'Peruana', 'Boliviana', 'Argentina']

// La opción que abre un campo para escribir otra nacionalidad.
export const OTHER_NATIONALITY = 'other'

export const nationalityLabel = (value, sex) => (sex === 'male' ? value.replace(/a$/, 'o') : value)

export const PENSION_FUNDS = ['Capital', 'Cuprum', 'Habitat', 'Modelo', 'PlanVital', 'Provida', 'Uno']

export const HEALTH_INSURERS = ['Fonasa', 'Banmédica', 'Colmena', 'Consalud', 'Cruz Blanca', 'Esencial', 'Nueva Masvida', 'Vida Tres']

// Lo que se envía cuando la persona no sabe su AFP o su salud: la oficina lo
// completa al revisar la ficha.
export const UNKNOWN = 'No sabe'
