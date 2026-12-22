import { CARD, PRIMARY_BTN } from '../components/formStyles'
import { linkProblemText, canRetryLink } from '../utils/apiMessages'

// Por qué no se puede abrir la ficha, y un botón para reintentar si puede ser
// pasajero (sin señal, muchas personas a la vez).
export default function LinkProblem({ problem, message, onRetry }) {
  return (
    <section className={`${CARD} mt-8 space-y-4`}>
      <h1 className="text-xl font-semibold">No se puede abrir la ficha</h1>
      <p className="text-base">{message || linkProblemText(problem)}</p>
      {canRetryLink(problem) && (
        <button type="button" onClick={onRetry} className={PRIMARY_BTN}>
          Volver a intentar
        </button>
      )}
    </section>
  )
}
