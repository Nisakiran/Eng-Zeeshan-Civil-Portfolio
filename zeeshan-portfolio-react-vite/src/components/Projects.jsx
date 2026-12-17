import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { categories, firmProjects, img } from '../data'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const [cat, setCat] = useState('All')
  const list = firmProjects.filter((p) => cat === 'All' || p.cat === cat)
  return (
    <section id="projects" className="sec alt">
      <div className="wrap">
        <SectionHeading title="Projects Under the Firm" intro="Twelve projects delivered by Ch. Shoukat Ali Construction, the contracting firm where I served as Site Engineer. These are company projects, separate from my own residential work shown in the gallery." />
        <div className="filters" role="group" aria-label="Filter projects by category">
          {categories.map((c) => (
            <button key={c} className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="pgrid">
          {list.map((p) => (
            <article className="pcard" key={p.n}>
              {p.image ? <img src={img(p.image)} alt={p.name} loading="lazy" /> : <div className="pno" aria-hidden="true">{String(p.n).padStart(2, '0')}</div>}
              <div className="pbody">
                <span className="pcat">{p.cat}</span>
                <h3>{p.name}</h3>
                <p><MapPin size={14} /> {p.place}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
