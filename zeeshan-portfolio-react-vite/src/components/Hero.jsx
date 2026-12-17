import { Download, Mail, MapPin, Phone, ArrowDown } from 'lucide-react'
import { person, img } from '../data'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="kicker">Civil Engineer · 2026 Portfolio</p>
          <h1>{person.name}</h1>
          <p className="hero-title">{person.title}</p>
          <ul className="chips">{person.focus.map((f) => <li key={f}>{f}</li>)}</ul>
          <ul className="hero-contact">
            <li><MapPin size={16} /> {person.location}</li>
            <li><Mail size={16} /> <a href={`mailto:${person.email}`}>{person.email}</a></li>
            <li><Phone size={16} /> <a href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a></li>
          </ul>
          <div className="btns">
            <a className="btn btn-primary" href="#projects"><ArrowDown size={18} /> View My Projects</a>
            {!import.meta.env.VITE_PREVIEW && (
              <a className="btn btn-ghost" href="/Zeeshan-Shoukat-Portfolio.pdf" download><Download size={18} /> Download Portfolio</a>
            )}
            <a className="btn btn-ghost" href="#contact"><Mail size={18} /> Contact Me</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="arch"><img src={img('portrait')} alt="Portrait of Engr. M. Zeeshan Shoukat" /></div>
          <div className="tag"><strong>PKR 3.5 Cr</strong><span>Gulberg III residence, 4 months</span></div>
        </div>
      </div>
    </header>
  )
}
