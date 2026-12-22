import { CARD } from '../../components/formStyles'

// Una parte del formulario, con su número y su título.
export default function Section({ number, title, children }) {
  return (
    <section className={`${CARD} space-y-4`}>
      <h2 className="text-lg font-semibold">
        <span className="mr-2 text-[var(--color-accent)]">{number}.</span>
        {title}
      </h2>
      {children}
    </section>
  )
}
