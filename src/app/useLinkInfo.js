import { useEffect, useState } from 'react'
import { fetchLinkInfo } from '../services/onboardingApi'
import { forgetLink } from '../services/savedForms'
import { DEAD_LINK } from '../utils/apiMessages'
import { errorText } from '../utils/errorText'

// El formato del token del link, el mismo que revisa la función.
const TOKEN_RE = /^[A-Za-z0-9_-]{16,64}$/

const initialOf = (token) => {
  if (TOKEN_RE.test(token)) return { status: 'loading' }
  return { status: 'problem', problem: token ? 'invalid' : 'missing' }
}

// La contratación del link, al abrir la página: `{ status: 'loading' }`,
// `{ status: 'ready', info }` o `{ status: 'problem', problem, message? }`.
// Si el link ya no sirve, borra lo que el teléfono guardaba de él.
export default function useLinkInfo(token) {
  const [round, setRound] = useState(0)
  const [result, setResult] = useState(() => initialOf(token))

  useEffect(() => {
    if (!TOKEN_RE.test(token)) return undefined
    let alive = true
    fetchLinkInfo(token).then(
      ({ status, body }) => {
        if (!alive) return
        if (status === 200) {
          setResult({ status: 'ready', info: body })
          return
        }
        const problem = String(body?.error || 'internal')
        if (DEAD_LINK.includes(problem)) forgetLink(token)
        setResult({ status: 'problem', problem })
      },
      (err) => {
        if (alive) setResult({ status: 'problem', problem: 'network', message: errorText(err) })
      },
    )
    return () => {
      alive = false
    }
  }, [token, round])

  const retry = () => {
    setResult({ status: 'loading' })
    setRound((r) => r + 1)
  }

  return { ...result, retry }
}
