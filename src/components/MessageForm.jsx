import { useState } from 'react'
import { personalData } from '../data/portfolioData'

const WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'
const MAX_MSG_LENGTH = 1000

function validateFields(name, email, message) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter at least 2 characters.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.'
  }
  return errors
}

function MessageForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)
  const [lastSentAt, setLastSentAt] = useState(0)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (botcheck) return

    const now = Date.now()
    if (now - lastSentAt < 5000) {
      setStatus({ type: 'error', text: 'Please wait a few seconds before sending again.' })
      return
    }

    const fieldErrors = validateFields(name, email, message)
    setErrors(fieldErrors)
    if (Object.keys(fieldErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields below.' })
      return
    }

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (WEB3FORMS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const subject = encodeURIComponent(`Portfolio message from ${trimmedName}`)
      const body = encodeURIComponent(`${trimmedMessage}\n\nFrom: ${trimmedName} (${trimmedEmail})`)
      window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`
      setLastSentAt(now)
      setStatus({
        type: 'success',
        text: `Draft ready! Your email client opened to send to ${personalData.email}.`,
      })
      return
    }

    setSubmitting(true)
    setStatus({ type: '', text: '' })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Portfolio message from ${trimmedName}`,
        }),
      })
      const data = await response.json()
      if (data.success) {
        setLastSentAt(now)
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent successfully.',
        })
        setName('')
        setEmail('')
        setMessage('')
        setErrors({})
      } else {
        setStatus({ type: 'error', text: 'Could not send right now. Please try emailing directly.' })
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please try emailing directly.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="message" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">07.</span> Send a Message
        </h2>
        <form className="message-form glass-card reveal" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            name="botcheck"
            className="honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={botcheck}
            onChange={(e) => setBotcheck(e.target.value)}
            aria-hidden="true"
          />
          <div className="message-grid">
            <label className="message-field">
              <span>Name</span>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                aria-invalid={Boolean(errors.name)}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
                }}
                required
              />
              {errors.name && <small className="field-error">{errors.name}</small>}
            </label>
            <label className="message-field">
              <span>Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                aria-invalid={Boolean(errors.email)}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                }}
                required
              />
              {errors.email && <small className="field-error">{errors.email}</small>}
            </label>
          </div>
          <label className="message-field">
            <span className="message-label-row">
              <span>Message</span>
              <small className="char-counter">
                {message.length}/{MAX_MSG_LENGTH}
              </small>
            </span>
            <textarea
              rows={5}
              maxLength={MAX_MSG_LENGTH}
              placeholder="Write your message here..."
              value={message}
              aria-invalid={Boolean(errors.message)}
              onChange={(e) => {
                setMessage(e.target.value)
                if (errors.message) setErrors((prev) => ({ ...prev, message: '' }))
              }}
              required
            />
            {errors.message && <small className="field-error">{errors.message}</small>}
          </label>
          <div className="message-actions">
            <button type="submit" className="btn btn-primary btn-magnetic" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
            {status.text && (
              <p className={`message-status is-${status.type}`} role="status">
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

export default MessageForm
