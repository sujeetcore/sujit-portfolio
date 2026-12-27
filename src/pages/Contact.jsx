import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import Button from '../components/Button.jsx'
import SocialIcons from '../components/SocialIcons.jsx'

const EMAIL = 'sujit.sah.tech@gmail.com'
const empty = { name: '', email: '', subject: '', message: '' }

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name', placeholder: 'Your name' },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
  { name: 'subject', label: 'Subject', type: 'text', placeholder: 'What is it about?', wide: true },
  { name: 'message', label: 'Message', multiline: true, placeholder: 'Tell me about your idea...', wide: true },
]

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter a valid email, like name@example.com.'
  if (!values.subject.trim()) errors.subject = 'Enter a subject.'
  if (values.message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

const gradientText = 'bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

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
    const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setStatus('Your email app should open. Press send there to finish.')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setStatus(`Copy this address: ${EMAIL}`)
    }
  }

  return (
    <div className="grid gap-12 pt-8 lg:grid-cols-[2fr_3fr]">
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="font-display text-5xl font-extrabold leading-tight sm:text-6xl">
          Let's Work <span className={gradientText}>Together</span>
        </h1>
        <p className="mt-5 max-w-md leading-7 text-muted sm:text-lg">
          Have a project, internship or question? Send me a message.
        </p>

        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-4 rounded-2xl border border-muted/15 bg-card p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
              <Mail aria-hidden="true" />
            </span>
            <a href={`mailto:${EMAIL}`} className="min-w-0 flex-1 hover:text-primary">
              <span className="block text-sm text-muted">Email</span>
              <span className="block break-all font-medium">{EMAIL}</span>
            </a>
            <button type="button" onClick={copyEmail} className="rounded-lg p-2 hover:text-primary" aria-label="Copy email address">
              {copied ? <Check className="size-5 text-emerald-400" /> : <Copy className="size-5" />}
            </button>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-muted/15 bg-card p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-secondary/15 text-secondary">
              <MapPin aria-hidden="true" />
            </span>
            <p>
              <span className="block text-sm text-muted">Location</span>
              <span className="block font-medium">Kathmandu, Nepal</span>
            </p>
          </div>
        </div>

        <div className="mt-8">
          <SocialIcons />
        </div>
      </motion.div>

      <motion.div
        className="rounded-3xl bg-gradient-to-br from-primary via-secondary/40 to-transparent p-px shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <form onSubmit={handleSubmit} noValidate className="grid h-full content-start gap-5 rounded-3xl bg-card p-6 sm:grid-cols-2 sm:p-8">
          <h2 className="font-display text-2xl font-bold sm:col-span-2">Send a message</h2>

          {fields.map(({ name, label, multiline, wide, ...rest }) => {
            const Field = multiline ? 'textarea' : 'input'
            return (
              <div key={name} className={wide ? 'sm:col-span-2' : ''}>
                <label htmlFor={name} className="text-sm font-medium">{label}</label>
                <Field
                  id={name}
                  name={name}
                  value={values[name]}
                  onChange={handleChange}
                  rows={multiline ? 6 : undefined}
                  required
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                  className={`mt-2 w-full rounded-xl border bg-bg px-4 py-3 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/20 ${
                    errors[name] ? 'border-red-400' : 'border-muted/25'
                  }`}
                  {...rest}
                />
                {errors[name] && (
                  <motion.p id={`${name}-error`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-sm text-red-400">
                    {errors[name]}
                  </motion.p>
                )}
              </div>
            )
          })}

          <div className="sm:col-span-2">
            <Button type="submit">
              <span className="inline-flex items-center gap-2">
                Send Message <Send className="size-4" aria-hidden="true" />
              </span>
            </Button>
            <p role="status" className="mt-3 text-sm text-muted">{status}</p>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
