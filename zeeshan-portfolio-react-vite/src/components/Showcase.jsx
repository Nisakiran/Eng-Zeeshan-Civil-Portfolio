import { useState } from 'react'
import { ZoomIn } from 'lucide-react'
import { img } from '../data'
import Lightbox from './Lightbox'

export default function Showcase({ data }) {
  const [idx, setIdx] = useState(null)
  const items = data.images.map((i) => ({ ...i, src: img(i.src) }))
  return (
    <article className="show" id={`gallery-${data.id}`}>
      <div className="show-text">
        <p className="place">{data.place}</p>
        <h3>{data.title}</h3>
        <p>{data.text}</p>
        {data.specs && (
          <>
            <h4>{data.specsTitle}</h4>
            <ul>{data.specs.map((s) => <li key={s}>{s}</li>)}</ul>
          </>
        )}
        <p className="credit">{data.credit}</p>
      </div>
      <div className={`gallery ${data.layout}`} style={{ '--cols': data.cols }}>
        {items.map((it, i) => (
          <button key={it.caption} className={`tile ${it.contain ? 'contain' : ''}`} onClick={() => setIdx(i)} aria-label={`Enlarge: ${it.caption}`}>
            <img src={it.src} alt={it.caption} loading="lazy" />
            <span><ZoomIn size={15} /> {it.caption}</span>
          </button>
        ))}
      </div>
      <Lightbox items={items} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </article>
  )
}
