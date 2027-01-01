import { useEffect, useRef, useState } from 'react'
import {
  aboutData,
  certificationsData,
  experienceData,
  personalData,
  projectsData,
  skillsData,
} from '../data/portfolioData'

const quickPrompts = ['Projects', 'Skills', 'Experience', 'Certifications', 'Contact']

function getRaviReply(raw) {
  const q = raw.toLowerCase().trim()

  if (!q) {
    return `Ask me about ${personalData.firstName}'s projects, skills, experience, certifications, or how to get in touch!`
  }

  if (q.includes('project') || q.includes('voting') || q.includes('neuro') || q.includes('picknext') || q.includes('built')) {
    const list = projectsData.map((p) => `• ${p.title} (${p.tech.slice(0, 3).join(', ')})`).join('\n')
    return `${personalData.firstName} has built:\n${list}\nClick any project card in section 03 to view its full case study.`
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('react') || q.includes('odoo') || q.includes('docker')) {
    const top = skillsData.map((s) => s.name).join(', ')
    return `Key skills include: ${top}.`
  }

  if (q.includes('experience') || q.includes('work') || q.includes('job') || q.includes('intern') || q.includes('esehat') || q.includes('cognifyz')) {
    const summary = experienceData.map((e) => `• ${e.role} @ ${e.company} (${e.period})`).join('\n')
    return `Experience:\n${summary}`
  }

  if (q.includes('cert') || q.includes('course') || q.includes('badge') || q.includes('award')) {
    const list = certificationsData.map((c) => `• ${c.title} — ${c.issuer} (${c.year})`).join('\n')
    return `Certifications:\n${list}`
  }

  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach') || q.includes('linkedin') || q.includes('github') || q.includes('resume')) {
    return `You can email ${personalData.name} at ${personalData.email}, connect on LinkedIn (${personalData.socials.linkedin}), or check GitHub (${personalData.socials.github}). You can also download the PDF resume from the footer QR card!`
  }

  if (q.includes('about') || q.includes('who') || q.includes('hi') || q.includes('hello')) {
    return `${personalData.name} is a ${personalData.role} based in ${personalData.location}. ${aboutData.bio[0]}`
  }

  return `I can tell you about ${personalData.firstName}'s Projects, Skills, Experience, Certifications, or Contact info — try tapping a quick prompt below!`
}

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Hi! I'm Ask ${personalData.firstName} AI. Ask me about projects, skills, experience, certifications, or contact details.`,
    },
  ])
  const logRef = useRef(null)

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [messages, typing, open])

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)

    window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'bot', text: getRaviReply(trimmed) }])
      setTyping(false)
    }, 380)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendMessage(input)
  }

  return (
    <div className={`chat-widget${open ? ' is-open' : ''}`}>
      {open && (
        <div className="chat-panel" role="dialog" aria-label={`Ask ${personalData.firstName} AI`}>
          <div className="chat-header">
            <div>
              <p className="chat-title">Ask {personalData.firstName} AI</p>
              <p className="chat-subtitle">Instant portfolio FAQ</p>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="chat-log" ref={logRef}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-msg chat-msg-${msg.role}`}>
                {msg.text}
              </div>
            ))}
            {typing && (
              <div className="chat-msg chat-msg-bot chat-typing" aria-label="Typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <div className="chat-chips">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="chat-chip"
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              aria-label="Ask a question"
            />
            <button type="submit" className="chat-send">
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-pill"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close Ask Ravi AI chat' : 'Open Ask Ravi AI chat'}
      >
        <span className="chat-pill-dot" aria-hidden="true" />
        <span>Ask {personalData.firstName} AI</span>
      </button>
    </div>
  )
}

export default ChatWidget
