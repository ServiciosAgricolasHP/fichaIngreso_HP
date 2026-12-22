import { LABEL, ERROR_TEXT, fieldClass } from '../../components/formStyles'
import { MONTHS, birthYears, localIsoDate } from '../../utils/dates'
import { fieldId } from '../../utils/onboardingForm'

const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1))
const YEARS = birthYears(localIsoDate()).map(String)

// La fecha de nacimiento en tres listas (día, mes y año): en el teléfono, el
// calendario del navegador obliga a retroceder año por año.
export default function BirthDateField({ form, error, set }) {
  const cls = fieldClass(error)
  return (
    <fieldset>
      <legend className={LABEL}>Fecha de nacimiento</legend>
      <div className="grid grid-cols-[4.5rem_1fr_5.5rem] gap-2">
        <select
          id={fieldId('birthDate')}
          aria-label="Día"
          value={form.birthDay}
          onChange={(e) => set('birthDay', e.target.value)}
          aria-invalid={error ? true : undefined}
          className={cls}
        >
          <option value="">Día</option>
          {DAYS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <select
          aria-label="Mes"
          value={form.birthMonth}
          onChange={(e) => set('birthMonth', e.target.value)}
          aria-invalid={error ? true : undefined}
          className={cls}
        >
          <option value="">Mes</option>
          {MONTHS.map((m, i) => (
            <option key={m} value={String(i + 1)}>
              {m}
            </option>
          ))}
        </select>
        <select
          aria-label="Año"
          value={form.birthYear}
          onChange={(e) => set('birthYear', e.target.value)}
          aria-invalid={error ? true : undefined}
          className={cls}
        >
          <option value="">Año</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
      {error && <p className={ERROR_TEXT}>{error}</p>}
    </fieldset>
  )
}
