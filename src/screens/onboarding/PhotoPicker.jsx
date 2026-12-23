import { useRef, useState } from 'react'
import { LABEL, HINT, ERROR_TEXT, PRIMARY_BTN, GHOST_BTN } from '../../components/formStyles'
import { resizePhoto } from '../../services/photoResize'
import { attempt } from '../../utils/attempt'
import { errorText } from '../../utils/errorText'

// Una foto del carnet: se toma con la cámara o se elige de la galería, se
// achica en el teléfono y se muestra antes de enviarla. Si la ficha ya tiene
// esa foto (`sent`), la enviada sigue valiendo si no se cambia.
export default function PhotoPicker({ id, label, value, sent, error, onChange }) {
  const inputRef = useRef(null)
  const [preparing, setPreparing] = useState(false)
  const [problem, setProblem] = useState('')

  const pick = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setPreparing(true)
    setProblem('')
    const { value: dataUrl, error: err } = await attempt(() => resizePhoto(file))
    setPreparing(false)
    if (err) {
      setProblem(errorText(err, 'No se pudo leer la foto. Tómala de nuevo o elige otra.'))
      return
    }
    onChange(dataUrl)
  }

  const buttonText = preparing
    ? 'Preparando la foto…'
    : value
      ? 'Cambiar la foto'
      : sent
        ? 'Cambiar la foto enviada'
        : 'Tomar o elegir la foto'

  return (
    <div>
      <p className={LABEL}>{label}</p>
      {value && <img src={value} alt={label} className="mt-1 max-h-60 w-full rounded-lg border border-[var(--color-border)] object-contain" />}
      <button
        id={id}
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={preparing}
        aria-invalid={error ? true : undefined}
        className={`mt-2 ${value ? GHOST_BTN : PRIMARY_BTN}`}
      >
        {buttonText}
      </button>
      <input ref={inputRef} type="file" accept="image/*" onChange={pick} className="hidden" />
      {sent && !value && <p className={HINT}>Ya la enviaste. Cámbiala solo si salió mal.</p>}
      {(problem || error) && <p className={ERROR_TEXT}>{problem || error}</p>}
    </div>
  )
}
