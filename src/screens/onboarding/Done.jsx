import { CARD, OK_BOX, PRIMARY_BTN, GHOST_BTN } from '../../components/formStyles'
import { firstNameOf } from '../../utils/onboardingForm'
import { formatRutForDisplay } from '../../utils/rut'

// La ficha recién enviada: que llegó, que se puede corregir desde este
// teléfono, y la opción de llenar la de otra persona.
export default function Done({ entry, replaced, sentCount, onCorrect, onNew, onList }) {
  const name = firstNameOf(entry.form.name)
  return (
    <section className={`${CARD} space-y-4`}>
      <div role="status" className={OK_BOX}>
        <p className="text-lg font-semibold">¡Listo{name ? `, ${name}` : ''}! Tu ficha llegó a la oficina.</p>
        {replaced && <p className="mt-1">Reemplazó la que se había enviado antes con el RUT {formatRutForDisplay(entry.form.rut)}.</p>}
      </div>
      <p className="text-base">
        Si te equivocaste en algo, puedes corregirla desde este teléfono mientras la oficina no la revise.
      </p>
      <button type="button" onClick={onCorrect} className={GHOST_BTN}>
        Corregir esta ficha
      </button>
      <button type="button" onClick={onNew} className={PRIMARY_BTN}>
        Llenar la ficha de otra persona
      </button>
      {sentCount > 1 && (
        <button type="button" onClick={onList} className={GHOST_BTN}>
          Ver las {sentCount} fichas enviadas desde este teléfono
        </button>
      )}
    </section>
  )
}
