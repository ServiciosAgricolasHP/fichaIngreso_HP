import { CARD } from '../../components/formStyles'
import { displayDate } from '../../utils/dates'

// La contratación del link: para quién se va a trabajar, en qué y desde
// cuándo. Lo que falta no se muestra.
export default function HiringHeader({ info }) {
  const work = [info.jobTitle, info.workType].filter(Boolean).join(' · ')
  return (
    <header className="space-y-3">
      <h1 className="text-2xl font-bold">Ficha de ingreso</h1>
      <div className={`${CARD} space-y-1 text-base`}>
        {info.employer && <p className="font-semibold">{info.employer}</p>}
        {info.principal && <p>Para {info.principal}</p>}
        {work && <p>{work}</p>}
        {info.startDate && <p>Entrada: {displayDate(info.startDate)}</p>}
        {info.expiresOn && (
          <p className="text-sm text-[var(--color-muted)]">Puedes enviar tu ficha hasta el {displayDate(info.expiresOn)}.</p>
        )}
      </div>
      <p className="text-sm text-[var(--color-muted)]">Lo que escribas aquí lo ve solo la oficina, no tu supervisor.</p>
    </header>
  )
}
