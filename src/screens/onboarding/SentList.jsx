import { useState } from 'react'
import { CARD, PRIMARY_BTN, GHOST_BTN } from '../../components/formStyles'
import { formatRutForDisplay } from '../../utils/rut'

const sentDate = (iso) => {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('es-CL', { day: 'numeric', month: 'long' })
}

// Las fichas enviadas desde este teléfono con este link: se pueden corregir o
// borrar de aquí. Borrarla del teléfono no la borra de la oficina.
export default function SentList({ sent, onCorrect, onRemove, onNew }) {
  const [confirming, setConfirming] = useState('')
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">Fichas enviadas desde este teléfono</h2>
      <ul className="space-y-3">
        {sent.map((entry) => (
          <li key={entry.formId} className={`${CARD} space-y-3`}>
            <div>
              <p className="text-base font-semibold">{entry.form.name}</p>
              <p className="text-sm text-[var(--color-muted)]">
                RUT {formatRutForDisplay(entry.form.rut)}
                {sentDate(entry.sentAt) && ` · enviada el ${sentDate(entry.sentAt)}`}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => onCorrect(entry)} className={GHOST_BTN}>
                Corregir
              </button>
              {confirming === entry.formId ? (
                <button type="button" onClick={() => onRemove(entry.formId)} className={`${GHOST_BTN} text-[var(--color-danger)]`}>
                  Sí, borrar de aquí
                </button>
              ) : (
                <button type="button" onClick={() => setConfirming(entry.formId)} className={GHOST_BTN}>
                  Borrar de aquí
                </button>
              )}
            </div>
            {confirming === entry.formId && (
              <p className="text-sm text-[var(--color-muted)]">
                Se borra solo de este teléfono: la ficha sigue en la oficina, pero ya no se podrá corregir desde aquí.
              </p>
            )}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onNew} className={PRIMARY_BTN}>
        Llenar una ficha nueva
      </button>
    </section>
  )
}
