import { useState } from 'react'
import { SOCIALS } from '../data/portfolio'

const EMPTY = { name: '', email: '', message: '' }
const FIELDS = [
  { name: 'name', label: 'Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
]

function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email address.'
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

// Controlled form with validation. On success it opens the visitor's email app with the message filled in.
export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    const body = `${values.message}\n\nFrom: ${values.name} (${values.email})`
    window.location.href = `mailto:${SOCIALS.email}?subject=${encodeURIComponent('Portfolio message from ' + values.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setValues(EMPTY)
  }

  const inputClass = 'mt-1 w-full rounded-xl border-2 border-ink bg-card px-4 py-2'

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-4xl font-extrabold md:text-5xl">Contact me</h2>
      <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-xl space-y-4">
        {FIELDS.map(({ name, label, type }) => (
          <div key={name}>
            <label htmlFor={name} className="font-medium">{label}</label>
            <input id={name} name={name} type={type} value={values[name]} onChange={handleChange} className={inputClass} />
            {errors[name] && <p className="mt-1 text-sm font-bold text-coral">{errors[name]}</p>}
          </div>
        ))}
        <div>
          <label htmlFor="message" className="font-medium">Message</label>
          <textarea id="message" name="message" rows="4" value={values.message} onChange={handleChange} className={inputClass} />
          {errors.message && <p className="mt-1 text-sm font-bold text-coral">{errors.message}</p>}
        </div>
        <button type="submit" className="rounded-full border-2 border-ink bg-ink px-6 py-3 font-bold text-bg hover:bg-coral hover:text-ink">Send message</button>
        {sent && <p role="status" className="font-bold text-sea">Opening your email app with your message ready to send.</p>}
      </form>
    </section>
  )
}
