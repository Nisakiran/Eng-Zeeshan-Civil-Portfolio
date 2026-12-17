export default function SectionHeading({ title, intro, light }) {
  return (
    <header className={`sh ${light ? 'sh-light' : ''}`}>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </header>
  )
}
