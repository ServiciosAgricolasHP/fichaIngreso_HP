import Section from './Section'
import BirthDateField from './BirthDateField'
import ChoiceGroup from '../../components/ChoiceGroup'
import { TextInput, SelectInput } from '../../components/Field'
import { fieldId, MAX_LENGTH } from '../../utils/onboardingForm'
import { rutInput } from '../../utils/rut'
import {
  SEXES,
  MARITAL_STATUSES,
  NATIONALITIES,
  OTHER_NATIONALITY,
  maritalLabel,
  nationalityLabel,
} from '../../utils/personalData'

// Quién es: nombre, RUT, sexo, fecha de nacimiento, nacionalidad y estado
// civil. La nacionalidad y el estado civil se muestran según el sexo elegido.
export default function PersonalSection({ form, errors, set }) {
  const nationalities = [
    ...NATIONALITIES.map((n) => ({ value: n, label: nationalityLabel(n, form.sex) })),
    { value: OTHER_NATIONALITY, label: 'Otra' },
  ]
  const maritalStatuses = MARITAL_STATUSES.map((s) => ({ value: s, label: maritalLabel(s, form.sex) }))
  return (
    <Section number={1} title="Tus datos">
      <TextInput
        id={fieldId('name')}
        label="Nombre completo"
        hint="Nombres y apellidos, como en tu carnet."
        error={errors.name}
        value={form.name}
        onChange={(v) => set('name', v)}
        autoComplete="name"
        autoCapitalize="words"
        maxLength={MAX_LENGTH.name}
      />
      <TextInput
        id={fieldId('rut')}
        label="RUT"
        hint="Con el dígito verificador. Ejemplo: 12.345.678-5"
        error={errors.rut}
        value={form.rut}
        onChange={(v) => set('rut', rutInput(v))}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        inputMode="text"
        placeholder="12.345.678-5"
      />
      <ChoiceGroup
        id={fieldId('sex')}
        label="Sexo"
        options={SEXES}
        value={form.sex}
        onChange={(v) => set('sex', v)}
        error={errors.sex}
      />
      <BirthDateField form={form} error={errors.birthDate} set={set} />
      <SelectInput
        id={fieldId('nationality')}
        label="Nacionalidad"
        error={errors.nationality}
        value={form.nationality}
        onChange={(v) => set('nationality', v)}
        options={nationalities}
      />
      {form.nationality === OTHER_NATIONALITY && (
        <TextInput
          id={fieldId('nationalityOther')}
          label="¿Cuál?"
          error={errors.nationalityOther}
          value={form.nationalityOther}
          onChange={(v) => set('nationalityOther', v)}
          autoCapitalize="words"
          maxLength={MAX_LENGTH.nationalityOther}
        />
      )}
      <SelectInput
        id={fieldId('maritalStatus')}
        label="Estado civil"
        error={errors.maritalStatus}
        value={form.maritalStatus}
        onChange={(v) => set('maritalStatus', v)}
        options={maritalStatuses}
      />
    </Section>
  )
}
