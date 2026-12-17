import { GraduationCap, Briefcase } from 'lucide-react'
import { profile, highlights, stats, education, certifications, skills, experience, scope, company } from '../data'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

export function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap about">
        <div>
          <SectionHeading title="Professional Profile" />
          {profile.map((p) => <p className="lead" key={p}>{p}</p>)}
          <ul className="chips dark-chips">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <div className="stats">
          {stats.map((s) => <div className="stat" key={s.value}><strong>{s.value}</strong><span>{s.label}</span></div>)}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="sec alt">
      <div className="wrap two">
        <div>
          <SectionHeading title="Education" />
          <ol className="edu">
            {education.map((e) => (
              <li key={e.title}><span className="yr"><GraduationCap size={16} /> {e.years}</span><b>{e.title}</b>{e.place && <small>{e.place}</small>}</li>
            ))}
          </ol>
        </div>
        <div>
          <SectionHeading title="Certifications & Achievements" />
          <div className="certs">
            {certifications.map((c) => (
              <div className="cert" key={c.title}><Icon name={c.icon} /><div><b>{c.title}</b><small>{c.year}</small></div></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="sec">
      <div className="wrap">
        <SectionHeading title="Technical Skills" />
        <div className="skills">
          {skills.map((s) => (
            <div className="skill" key={s.title}>
              <div className="skill-h"><Icon name={s.icon} /><h3>{s.title}</h3></div>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="sec alt">
      <div className="wrap">
        <SectionHeading title="Professional Experience" />
        <ol className="timeline">
          {experience.map((x) => (
            <li key={x.title}>
              <time>{x.when}</time>
              <div className="tl-card"><span className="badge"><Briefcase size={13} /> {x.badge}</span><h3>{x.title}</h3><p>{x.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Scope() {
  return (
    <section id="scope" className="sec">
      <div className="wrap">
        <SectionHeading title="Scope of Site Work" />
        <div className="scope">
          {scope.map((s) => (
            <div className="scope-card" key={s.title}><Icon name={s.icon} size={28} /><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Company() {
  return (
    <section id="company" className="sec alt">
      <div className="wrap">
        <SectionHeading title="Company Background" />
        <p className="lead wide">{company.text}</p>
        <div className="cstats">
          {company.stats.map(([a, b]) => <div key={b}><strong>{a}</strong><span>{b}</span></div>)}
        </div>
        <p className="distinct"><b>Note:</b> the company's 32 years and its projects belong to the firm. My own engagement there ran from Nov 2025 to Jun 2026 as Site Engineer; see Professional Experience.</p>
      </div>
    </section>
  )
}
