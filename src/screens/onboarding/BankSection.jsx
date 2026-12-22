import Section from './Section'
import ChoiceGroup from '../../components/ChoiceGroup'
import { TextInput, SelectInput } from '../../components/Field'
import { fieldId, MAX_LENGTH, PAY_METHODS } from '../../utils/onboardingForm'
import { BANKS, ACCOUNT_TYPES, cleanAccountNumber } from '../../utils/banks'
import { rutInput } from '../../utils/rut'

const BANK_OPTIONS = BANKS.map((b) => ({ value: b.code, label: b.name }))
const OWNER_OPTIONS = [
  { value: 'yes', label: 'Sí' },
  { value: 'no', label: 'No, es de otra persona' },
]

// Cómo quiere recibir el sueldo, con las reglas de la ficha de TeRRa: la
// Cuenta RUT no pide banco ni número; otra cuenta pide el banco, el tipo y el
// número, que se limpia mientras se escribe; una cuenta de otra persona pide
// su nombre y su RUT.
export default function BankSection({ form, errors, set }) {
  const hasAccount = form.payMethod === 'bank' || form.payMethod === 'cuentaRut'
  return (
    <Section number={4} title="Cómo quieres recibir tu sueldo">
      <ChoiceGroup
        id={fieldId('payMethod')}
        label="Forma de pago"
        options={PAY_METHODS}
        value={form.payMethod}
        onChange={(v) => set('payMethod', v)}
        error={errors.payMethod}
        columns={1}
      />
      {form.payMethod === 'cuentaRut' && (
        <p className="text-sm text-[var(--color-muted)]">El número de la Cuenta RUT es el RUT sin el dígito verificador: no hace falta escribirlo.</p>
      )}
      {form.payMethod === 'bank' && (
        <>
          <SelectInput
            id={fieldId('bankCode')}
            label="Banco"
            error={errors.bankCode}
            value={form.bankCode}
            onChange={(v) => set('bankCode', v)}
            options={BANK_OPTIONS}
          />
          <ChoiceGroup
            id={fieldId('accountType')}
            label="Tipo de cuenta"
            options={ACCOUNT_TYPES}
            value={form.accountType}
            onChange={(v) => set('accountType', v)}
            error={errors.accountType}
          />
          <TextInput
            id={fieldId('accountNumber')}
            label="Número de cuenta"
            hint="Solo los números: los guiones y los ceros del principio se quitan solos."
            error={errors.accountNumber}
            value={form.accountNumber}
            onChange={(v) => set('accountNumber', cleanAccountNumber(v))}
            inputMode="numeric"
            autoComplete="off"
          />
        </>
      )}
      {hasAccount && (
        <ChoiceGroup
          id={fieldId('ownAccount')}
          label="¿La cuenta está a tu nombre?"
          options={OWNER_OPTIONS}
          value={form.ownAccount}
          onChange={(v) => set('ownAccount', v)}
          error={errors.ownAccount}
        />
      )}
      {hasAccount && form.ownAccount === 'no' && (
        <>
          <TextInput
            id={fieldId('holderName')}
            label="Nombre de la persona dueña de la cuenta"
            error={errors.holderName}
            value={form.holderName}
            onChange={(v) => set('holderName', v)}
            autoCapitalize="words"
            maxLength={MAX_LENGTH.holderName}
          />
          <TextInput
            id={fieldId('holderRut')}
            label="RUT de la persona dueña de la cuenta"
            error={errors.holderRut}
            value={form.holderRut}
            onChange={(v) => set('holderRut', rutInput(v))}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="12.345.678-5"
          />
        </>
      )}
    </Section>
  )
}
