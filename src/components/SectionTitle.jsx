export default function SectionTitle({ title, text }) {
  return (
    <div className="mb-8 max-w-xl">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      {text && <p className="mt-2 text-muted">{text}</p>}
    </div>
  )
}