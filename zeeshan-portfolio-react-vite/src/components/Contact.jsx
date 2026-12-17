import { useState } from 'react'
import { Mail, Phone, MessageCircle, MapPin, Send } from 'lucide-react'
import { person } from '../data'
import SectionHeading from './SectionHeading'

const check = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email address, like name@example.com.'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}
const formspree = import.meta.env.VITE_FORMSPREE_ID

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('')
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const found = check(v)
    setErr(found)
    if (Object.keys(found).length) return
    if (formspree) {
      setStatus('sending')
      try {
        const r = await fetch(`https://formspree.io/f/${formspree}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
        if (!r.ok) throw new Error()
        setStatus('sent'); setV({ name: '', email: '', message: '' })
      } catch { setStatus('failed') }
    } else {
      const body = `${v.message}\n\nFrom: ${v.name} (${v.email})`
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + v.name)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
    }
  }
  const field = (k, label, props = {}) => (
    <label className="f">
      <span>{label}</span>
      {k === 'message' ? <textarea rows="5" value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} /> : <input value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} {...props} />}
      {err[k] && <em role="alert">{err[k]}</em>}
    </label>
  )
  return (
    <section id="contact" className="sec dark">
      <div className="wrap">
        <SectionHeading light title="Contact" intro="Open to site engineering, QC/QA and quantity surveying work. References available upon request." />
        <div className="contact-grid">
          <div className="cinfo">
            <a href={`mailto:${person.email}`}><Mail /> <span><b>Email</b>{person.email}</span></a>
            <a href={`tel:${person.phone.replace(/\s/g, '')}`}><Phone /> <span><b>Phone</b>{person.phone}</span></a>
            <a href={`tel:${person.phone2.replace(/\s/g, '')}`}><Phone /> <span><b>Additional phone</b>{person.phone2}</span></a>
            <a href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle /> <span><b>WhatsApp</b>Chat on {person.phone}</span></a>
            <p className="loc"><MapPin /> <span><b>Location</b>Lahore, Punjab, Pakistan</span></p>
          </div>
          <form onSubmit={submit} noValidate>
            {field('name', 'Your name', { autoComplete: 'name' })}
            {field('email', 'Your email', { type: 'email', autoComplete: 'email' })}
            {field('message', 'Message')}
            <button className="btn btn-primary" type="submit" disabled={status === 'sending'}><Send size={18} /> {status === 'sending' ? 'Sending…' : formspree ? 'Send message' : 'Compose email'}</button>
            <p className="note" role="status">
              {status === 'sent' && 'Message sent. Thank you, I will reply soon.'}
              {status === 'failed' && `Sending failed. Please email ${person.email} directly.`}
              {status === 'mailto' && `Your email app should now open with the message ready to send. If nothing opens, email ${person.email} directly.`}
              {!status && !formspree && 'This form opens your email app with your message pre-filled; it does not send from the website.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
