import { LABEL, HINT, ERROR_TEXT, fieldClass } from './formStyles'

// Un campo con su etiqueta, y debajo el error o, sin error, la ayuda.
export default function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-note`} className={ERROR_TEXT}>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-note`} className={HINT}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function TextInput({ id, label, hint, error, value, onChange, ...props }) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        className={fieldClass(error)}
        {...props}
      />
    </Field>
  )
}

// Una lista desplegable. `options`: `[{ value, label }]`; sin elegir muestra
// "Elige…".
export function SelectInput({ id, label, hint, error, value, onChange, options }) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        className={fieldClass(error)}
      >
        <option value="">Elige…</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  )
}
