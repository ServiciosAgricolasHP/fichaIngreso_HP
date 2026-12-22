import Section from './Section'
import { SelectInput } from '../../components/Field'
import { fieldId } from '../../utils/onboardingForm'
import { PENSION_FUNDS, HEALTH_INSURERS, UNKNOWN } from '../../utils/personalData'

const PENSION_OPTIONS = [...PENSION_FUNDS.map((p) => ({ value: p, label: p })), { value: UNKNOWN, label: 'No tengo AFP o no sé cuál' }]
const HEALTH_OPTIONS = [...HEALTH_INSURERS.map((h) => ({ value: h, label: h })), { value: UNKNOWN, label: 'No sé' }]

// La AFP y la salud (Fonasa o la Isapre). Quien no sabe lo dice, y la oficina
// lo completa.
export default function PensionSection({ form, errors, set }) {
  return (
    <Section number={3} title="Previsión">
      <SelectInput
        id={fieldId('pensionFund')}
        label="AFP"
        error={errors.pensionFund}
        value={form.pensionFund}
        onChange={(v) => set('pensionFund', v)}
        options={PENSION_OPTIONS}
      />
      <SelectInput
        id={fieldId('healthInsurance')}
        label="Salud"
        hint="Si no tienes Isapre, es Fonasa."
        error={errors.healthInsurance}
        value={form.healthInsurance}
        onChange={(v) => set('healthInsurance', v)}
        options={HEALTH_OPTIONS}
      />
    </Section>
  )
}
