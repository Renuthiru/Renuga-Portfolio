import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import SectionTitle from './SectionTitle'
import { profile } from '../data/portfolioData'

const initialForm = { name: '', email: '', message: '' }

function ContactSection() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ loading: false, message: '' })
  const [errors, setErrors] = useState({})

  const isValid = useMemo(
    () =>
      form.name.trim().length >= 2 &&
      /\S+@\S+\.\S+/.test(form.email) &&
      form.message.trim().length >= 12,
    [form],
  )

  const validate = () => {
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name.'
    if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Please enter a valid email.'
    if (form.message.trim().length < 12) nextErrors.message = 'Message should be at least 12 characters.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setStatus({ loading: true, message: '' })
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (serviceId && templateId && publicKey) {
        await emailjs.send(serviceId, templateId, form, publicKey)
        setStatus({ loading: false, message: 'Message sent successfully. Thank you!' })
      } else {
        const mailto = `mailto:${profile.email}?subject=Portfolio%20Connect%20Request&body=${encodeURIComponent(
          `${form.name} (${form.email})\n\n${form.message}`,
        )}`
        window.location.href = mailto
        setStatus({ loading: false, message: 'Opening your email client to send the message.' })
      }
      setForm(initialForm)
    } catch {
      setStatus({ loading: false, message: 'Failed to send. Please try again in a moment.' })
    }
  }

  return (
    <section id="contact" className="section">
      <SectionTitle title="Contact Me" subtitle="Let&apos;s Connect" />
      <motion.form className="contact-form glass-card" onSubmit={onSubmit} whileHover={{ y: -2 }}>
        <label>
          Name
          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            placeholder="Your name"
          />
          {errors.name && <span>{errors.name}</span>}
        </label>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            placeholder="your@email.com"
          />
          {errors.email && <span>{errors.email}</span>}
        </label>
        <label>
          Message
          <textarea
            rows="5"
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
            placeholder="Tell me about your project..."
          />
          {errors.message && <span>{errors.message}</span>}
        </label>
        <button className="btn primary" type="submit" disabled={!isValid || status.loading}>
          {status.loading ? 'Sending...' : 'Send Message'}
        </button>
        {status.message && <p className="status-msg">{status.message}</p>}
      </motion.form>
    </section>
  )
}

export default ContactSection
