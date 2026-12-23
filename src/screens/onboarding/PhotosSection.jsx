import Section from './Section'
import PhotoPicker from './PhotoPicker'
import { fieldId } from '../../utils/onboardingForm'

// Las dos fotos del carnet, opcionales. Solo las ve la oficina. `sent` dice
// cuáles ya tiene la ficha que se corrige.
export default function PhotosSection({ photos, sent, setPhoto, errors }) {
  return (
    <Section number={5} title="Fotos de tu carnet (opcional)">
      <p className="text-sm text-[var(--color-muted)]">
        No son obligatorias, pero ayudan a la oficina a revisar tus datos. Con buena luz, sin reflejos y con el carnet
        entero, que se lean bien.
      </p>
      <PhotoPicker
        id={fieldId('photoFront')}
        label="Frente del carnet"
        value={photos.front}
        sent={sent.front}
        error={errors.photoFront}
        onChange={(v) => setPhoto('front', v)}
      />
      <PhotoPicker
        id={fieldId('photoBack')}
        label="Reverso del carnet"
        value={photos.back}
        sent={sent.back}
        error={errors.photoBack}
        onChange={(v) => setPhoto('back', v)}
      />
    </Section>
  )
}
