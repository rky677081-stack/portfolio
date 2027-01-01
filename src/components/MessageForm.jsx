import { useState } from 'react'
import { personalData } from '../data/portfolioData'

const WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'

function MessageForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [status, setStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (botcheck) return

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' })
      return
    }

    if (WEB3FORMS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const subject = encodeURIComponent(`Portfolio message from ${trimmedName}`)
      const body = encodeURIComponent(`${trimmedMessage}\n\nFrom: ${trimmedName} (${trimmedEmail})`)
      window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`
      setStatus({
        type: 'success',
        text: `Opened your mail app to send a draft to ${personalData.email}.`,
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
        setStatus({ type: 'success', text: 'Message sent! Thanks for reaching out.' })
        setName('')
        setEmail('')
        setMessage('')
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
        <form className="message-form reveal" onSubmit={handleSubmit} noValidate>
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
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="message-field">
              <span>Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
          </div>
          <label className="message-field">
            <span>Message</span>
            <textarea
              rows={5}
              placeholder="Write your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>
          <div className="message-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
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
