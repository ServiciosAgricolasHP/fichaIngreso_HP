import PersonalSection from './PersonalSection'
import ContactSection from './ContactSection'
import PensionSection from './PensionSection'
import BankSection from './BankSection'
import PhotosSection from './PhotosSection'
import useOnboardingForm from './useOnboardingForm'
import { CARD, ERROR_BOX, WARN_BOX, ERROR_TEXT, PRIMARY_BTN, GHOST_BTN } from '../../components/formStyles'
import { fieldId } from '../../utils/onboardingForm'

// La ficha: los datos de la persona, la previsión, el banco, las fotos del
// carnet (opcionales) y la aceptación del uso de sus datos. Al corregir una
// ficha enviada (`entry`) parte de lo que se envió.
export default function OnboardingForm({ token, info, entry, onSent, onCancel }) {
  const { form, set, photos, sentPhotos, setPhoto, errors, notice, busy, correcting, submit } = useOnboardingForm({ token, entry, onSent })
  const company = info.employer || 'la empresa'

  const onSubmit = (event) => {
    event.preventDefault()
    submit()
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      {correcting && <p className={WARN_BOX}>Estás corrigiendo la ficha de {form.name || 'esta persona'}. Cambia lo que haga falta y vuelve a enviarla.</p>}
      {!correcting && info.full && (
        <p className={WARN_BOX}>
          Este link ya completó sus cupos. Solo sirve para volver a enviar una ficha con el mismo RUT; si todavía no envías la tuya, pídele otro link a tu supervisor.
        </p>
      )}
      <PersonalSection form={form} errors={errors} set={set} />
      <ContactSection form={form} errors={errors} set={set} />
      <PensionSection form={form} errors={errors} set={set} />
      <BankSection form={form} errors={errors} set={set} />
      <PhotosSection photos={photos} sent={sentPhotos} setPhoto={setPhoto} errors={errors} />
      <section className={`${CARD} space-y-4`}>
        <label className="flex min-h-[48px] items-start gap-3 text-base">
          <input
            id={fieldId('consent')}
            type="checkbox"
            checked={form.consent}
            onChange={(e) => set('consent', e.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            className="mt-1 size-6 shrink-0 accent-[var(--color-accent)]"
          />
          <span>
            Acepto que {company} guarde estos datos y las fotos de mi carnet, si las mando, para hacer mi contrato, pagarme y cumplir con las
            obligaciones laborales y previsionales. Puedo pedir en la oficina ver, corregir o borrar mis datos.
          </span>
        </label>
        {errors.consent && <p className={ERROR_TEXT}>{errors.consent}</p>}
        {notice && (
          <p role="alert" className={ERROR_BOX}>
            {notice}
          </p>
        )}
        <button type="submit" disabled={busy} className={PRIMARY_BTN}>
          {busy ? 'Enviando…' : correcting ? 'Enviar la corrección' : 'Enviar mi ficha'}
        </button>
        {busy && <p className="text-center text-sm text-[var(--color-muted)]">Con poca señal puede tardar un poco. No cierres esta página.</p>}
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={busy} className={GHOST_BTN}>
            Volver a las fichas enviadas
          </button>
        )}
      </section>
    </form>
  )
}
