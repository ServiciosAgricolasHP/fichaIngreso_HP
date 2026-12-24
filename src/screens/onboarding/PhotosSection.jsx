import Section from './Section'
import PhotoPicker from './PhotoPicker'
import { fieldId } from '../../utils/onboardingForm'

// Las dos fotos del carnet. Solo las ve la oficina.
export default function PhotosSection({ photos, setPhoto, errors, correcting }) {
  return (
    <Section number={5} title="Fotos de tu carnet">
      <p className="text-sm text-[var(--color-muted)]">
        Con buena luz, sin reflejos y con el carnet entero, que se lean bien los datos.
      </p>
      <PhotoPicker
        id={fieldId('photoFront')}
        label="Frente del carnet"
        value={photos.front}
        sent={correcting}
        error={errors.photoFront}
        onChange={(v) => setPhoto('front', v)}
      />
      <PhotoPicker
        id={fieldId('photoBack')}
        label="Reverso del carnet"
        value={photos.back}
        sent={correcting}
        error={errors.photoBack}
        onChange={(v) => setPhoto('back', v)}
      />
    </Section>
  )
}
