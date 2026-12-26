import { useState } from 'react'
import { Mail, MapPin } from 'lucide-react'
import Button from '../components/Button.jsx'
import SocialIcons from '../components/SocialIcons.jsx'

const EMAIL = 'sujit.sah.tech@gmail.com'
const empty = { name: '', email: '', subject: '', message: '' }

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text' },
  { name: 'message', label: 'Message', multiline: true },
]

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter a valid email, like name@example.com.'
  if (!values.subject.trim()) errors.subject = 'Enter a subject.'
  if (values.message.trim().length < 10)
    errors.message = 'Write at least 10 characters.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setStatus('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const subject = encodeURIComponent(values.subject)
    const body = encodeURIComponent(
      `${values.message}\n\nFrom: ${values.name} (${values.email})`,
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setStatus('Your email app should open. Press send there to finish.')
  }

  return (
    <div className="page-section page-contact pt-8">
      <div className="page-intro">
        <p className="eyebrow">Get in touch</p>
        <h1 className="page-title">Let's Work Together</h1>
        <p className="page-description">
          Have a project, internship or question? Send me a message.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_2fr]">
        <div className="space-y-4">
          <a href={`mailto:${EMAIL}`} className="block rounded-2xl border border-muted/15 bg-card p-5 hover:border-primary">
            <Mail className="text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-display font-semibold">Email</h2>
            <p className="break-all text-muted">{EMAIL}</p>
          </a>
          <div className="rounded-2xl border border-muted/15 bg-card p-5">
            <MapPin className="text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-display font-semibold">Location</h2>
            <p className="text-muted">Kathmandu, Nepal</p>
          </div>
          <SocialIcons />
        </div>

        <form onSubmit={handleSubmit} noValidate className="contact-form space-y-5 rounded-2xl border border-muted/15 bg-card/70 p-6 backdrop-blur">
          {fields.map(({ name, label, multiline, ...rest }) => {
            const Field = multiline ? 'textarea' : 'input'
            return (
              <div key={name}>
                <label htmlFor={name} className="text-sm font-medium">{label}</label>
                <Field
                  id={name}
                  name={name}
                  value={values[name]}
                  onChange={handleChange}
                  rows={multiline ? 5 : undefined}
                  required
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                  className="mt-1 w-full rounded-xl border border-muted/30 bg-bg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/40"
                  {...rest}
                />
                {errors[name] && (
                  <p id={`${name}-error`} className="mt-1 text-sm text-red-400">{errors[name]}</p>
                )}
              </div>
            )
          })}
          <Button type="submit">Send Message</Button>
          <p role="status" className="text-sm text-muted">{status}</p>
        </form>
      </div>
    </div>
  )
}