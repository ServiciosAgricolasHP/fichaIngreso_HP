// Los estilos de los campos y botones. Todo lo que se toca mide al menos 48 px,
// y el texto de los campos 16 px: con menos, el iPhone agranda la página al
// tocar un campo.

export const FIELD =
  'mt-1 block w-full min-h-[48px] rounded-lg border bg-[var(--color-surface)] px-3 text-base text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]'

export const FIELD_OK = 'border-[var(--color-border)]'

export const FIELD_ERROR = 'border-[var(--color-danger)] focus:border-[var(--color-danger)]'

export const LABEL = 'block text-sm font-medium text-[var(--color-text)]'

export const HINT = 'mt-1 text-sm text-[var(--color-muted)]'

export const ERROR_TEXT = 'mt-1 text-sm font-medium text-[var(--color-danger)]'

export const PRIMARY_BTN =
  'flex min-h-[52px] w-full items-center justify-center rounded-lg bg-[var(--color-accent)] px-4 text-base font-semibold text-[var(--color-surface)] disabled:opacity-60'

export const GHOST_BTN =
  'flex min-h-[48px] w-full items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-base text-[var(--color-text)] disabled:opacity-60'

export const CARD = 'rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4'

export const ERROR_BOX = 'rounded-lg bg-[var(--color-danger-soft)] px-3 py-2 text-sm font-medium text-[var(--color-danger)]'

export const WARN_BOX = 'rounded-lg bg-[var(--color-warning-soft)] px-3 py-2 text-sm text-[var(--color-warning)]'

export const OK_BOX = 'rounded-lg bg-[var(--color-success-soft)] px-3 py-3 text-base text-[var(--color-success)]'

export const fieldClass = (error) => `${FIELD} ${error ? FIELD_ERROR : FIELD_OK}`
