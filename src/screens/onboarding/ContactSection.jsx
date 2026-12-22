import Section from './Section'
import { TextInput } from '../../components/Field'
import { fieldId, MAX_LENGTH } from '../../utils/onboardingForm'

// Dónde vive y cómo se le ubica. El correo es opcional.
export default function ContactSection({ form, errors, set }) {
  return (
    <Section number={2} title="Dónde vives y cómo te ubicamos">
      <TextInput
        id={fieldId('address')}
        label="Dirección"
        hint="Calle, número y villa o población."
        error={errors.address}
        value={form.address}
        onChange={(v) => set('address', v)}
        autoComplete="street-address"
        maxLength={MAX_LENGTH.address}
      />
      <TextInput
        id={fieldId('commune')}
        label="Comuna"
        error={errors.commune}
        value={form.commune}
        onChange={(v) => set('commune', v)}
        autoCapitalize="words"
        maxLength={MAX_LENGTH.commune}
      />
      <TextInput
        id={fieldId('phone')}
        label="Teléfono"
        error={errors.phone}
        value={form.phone}
        onChange={(v) => set('phone', v)}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+56 9 1234 5678"
        maxLength={MAX_LENGTH.phone}
      />
      <TextInput
        id={fieldId('email')}
        label="Correo (opcional)"
        error={errors.email}
        value={form.email}
        onChange={(v) => set('email', v)}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={MAX_LENGTH.email}
      />
    </Section>
  )
}
