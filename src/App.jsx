import { useState } from 'react'
import useLinkInfo from './app/useLinkInfo'
import LinkProblem from './screens/LinkProblem'
import Onboarding from './screens/Onboarding'

const tokenOf = (search) => new URLSearchParams(search).get('link') ?? ''

function Loading() {
  return (
    <p role="status" className="py-16 text-center text-base text-[var(--color-muted)]">
      Abriendo la ficha…
    </p>
  )
}

// La página entera: el link trae el token (`?link=…`), y con él la
// contratación. Una sola columna, pensada para el teléfono.
export default function App() {
  const [token] = useState(() => tokenOf(window.location.search))
  const link = useLinkInfo(token)
  return (
    <main className="mx-auto w-full max-w-md px-4 pb-12 pt-5">
      {link.status === 'loading' && <Loading />}
      {link.status === 'problem' && <LinkProblem problem={link.problem} message={link.message} onRetry={link.retry} />}
      {link.status === 'ready' && <Onboarding token={token} info={link.info} />}
    </main>
  )
}
