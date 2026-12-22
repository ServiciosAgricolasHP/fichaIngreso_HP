import { LABEL, ERROR_TEXT } from './formStyles'

const COLUMNS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' }

const OPTION =
  'min-h-[48px] rounded-lg border px-3 py-2 text-left text-base aria-checked:border-[var(--color-accent)] aria-checked:bg-[var(--color-accent-soft)] aria-checked:font-semibold'

// Opciones como botones grandes, una elegida a la vez: con el dedo es más
// fácil que una lista desplegable. `options`: `[{ value, label }]`.
export default function ChoiceGroup({ id, label, options, value, onChange, error, columns = 2 }) {
  return (
    <fieldset>
      <legend className={LABEL}>{label}</legend>
      <div
        id={id}
        tabIndex={-1}
        role="radiogroup"
        aria-invalid={error ? true : undefined}
        className={`mt-1 grid gap-2 outline-none ${COLUMNS[columns] ?? COLUMNS[2]}`}
      >
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={`${OPTION} ${error ? 'border-[var(--color-danger)]' : 'border-[var(--color-border)]'} bg-[var(--color-surface)] text-[var(--color-text)]`}
          >
            {o.label}
          </button>
        ))}
      </div>
      {error && <p className={ERROR_TEXT}>{error}</p>}
    </fieldset>
  )
}
