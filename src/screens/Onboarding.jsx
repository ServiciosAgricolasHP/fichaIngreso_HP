import { useState } from 'react'
import HiringHeader from './onboarding/HiringHeader'
import OnboardingForm from './onboarding/OnboardingForm'
import SentList from './onboarding/SentList'
import Done from './onboarding/Done'
import { readSent, removeSent } from '../services/savedForms'

// Lo que se ve con un link vigente. Tres vistas:
// - el formulario, para una ficha nueva o para corregir una enviada;
// - la ficha recién enviada;
// - las fichas enviadas desde este teléfono, si hay, al volver a abrir el link.
export default function Onboarding({ token, info }) {
  const [sent, setSent] = useState(() => readSent(token))
  const [view, setView] = useState(() => (sent.length ? { kind: 'list' } : { kind: 'form', entry: null }))
  // Cada formulario que se abre parte de cero.
  const [round, setRound] = useState(0)

  const openForm = (entry) => {
    setRound((r) => r + 1)
    setView({ kind: 'form', entry })
    window.scrollTo(0, 0)
  }

  const showList = () => {
    setView({ kind: 'list' })
    window.scrollTo(0, 0)
  }

  const onSent = (entry, replaced) => {
    setSent(readSent(token))
    setView({ kind: 'done', entry, replaced })
    window.scrollTo(0, 0)
  }

  const remove = (formId) => {
    const next = removeSent(token, formId)
    setSent(next)
    if (!next.length) openForm(null)
  }

  return (
    <div className="space-y-5">
      <HiringHeader info={info} />
      {view.kind === 'form' && (
        <OnboardingForm
          key={round}
          token={token}
          info={info}
          entry={view.entry}
          onSent={onSent}
          onCancel={sent.length ? showList : null}
        />
      )}
      {view.kind === 'done' && (
        <Done
          entry={view.entry}
          replaced={view.replaced}
          sentCount={sent.length}
          onCorrect={() => openForm(view.entry)}
          onNew={() => openForm(null)}
          onList={showList}
        />
      )}
      {view.kind === 'list' && (
        <SentList sent={sent} onCorrect={openForm} onRemove={remove} onNew={() => openForm(null)} />
      )}
    </div>
  )
}
