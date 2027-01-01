import { useEffect, useRef, useState } from 'react'
import {
  aboutData,
  certificationsData,
  educationData,
  experienceData,
  personalData,
  projectsData,
  skillsData,
} from '../data/portfolioData'

const quickPrompts = ['Projects', 'Skills', 'Experience', 'Education', 'Certifications', 'Contact']

function getInitialMessage() {
  return {
    role: 'bot',
    text: `Hi! I'm Ask ${personalData.firstName} AI. Ask me about projects, skills, Odoo/testing experience, education, certifications, or how to contact ${personalData.firstName}.`,
  }
}

function getRaviReply(raw) {
  const q = raw.toLowerCase().trim()

  if (!q) {
    return `Please type a short question about ${personalData.firstName}'s projects, skills, experience, education, certifications, or contact details.`
  }

  if (q.includes('voting')) {
    const p = projectsData.find((item) => item.title.toLowerCase().includes('voting'))
    if (p) {
      return `${p.title} (${p.category}): ${p.description}\nTech: ${p.tech.join(', ')}\nGitHub: ${p.github}`
    }
  }

  if (q.includes('neuro') || q.includes('translate') || q.includes('apk') || q.includes('download')) {
    const p = projectsData.find((item) => item.title.toLowerCase().includes('neuro'))
    if (p) {
      return `${p.title} (${p.category}): ${p.description}\nTech: ${p.tech.join(', ')}\nDownload APK: ${p.download}`
    }
  }

  if (q.includes('picknext') || q.includes('anime')) {
    const p = projectsData.find((item) => item.title.toLowerCase().includes('picknext'))
    if (p) {
      return `${p.title} (${p.category}): ${p.description}\nLive Demo: ${p.demo}\nGitHub: ${p.github}`
    }
  }

  if (q.includes('project') || q.includes('built') || q.includes('portfolio')) {
    const list = projectsData.map((p) => `• ${p.title} [${p.category}] — ${p.tech.slice(0, 3).join(', ')}`).join('\n')
    return `${personalData.firstName}'s featured projects:\n${list}\nTip: Click any project card in section 03 to view its full case study with challenges & solutions.`
  }

  if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('university') || q.includes('bsc')) {
    const edu = educationData[0]
    return `${edu.degree} (${edu.period})\n${edu.institution}\n${edu.details}`
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('react') || q.includes('odoo') || q.includes('docker') || q.includes('test')) {
    const cats = [...new Set(skillsData.map((s) => s.category))]
    const summary = cats
      .map((cat) => `${cat}: ${skillsData.filter((s) => s.category === cat).map((s) => s.name).join(', ')}`)
      .join('\n')
    return `Skills by category:\n${summary}`
  }

  if (q.includes('experience') || q.includes('work') || q.includes('job') || q.includes('intern') || q.includes('esehat') || q.includes('cognifyz')) {
    const summary = experienceData
      .map((e) => `• ${e.role} @ ${e.company} (${e.period})\n  Tech: ${e.tech.join(', ')}`)
      .join('\n')
    return `Work Experience:\n${summary}`
  }

  if (q.includes('cert') || q.includes('course') || q.includes('badge') || q.includes('award')) {
    const list = certificationsData.map((c) => `• ${c.title} — ${c.issuer} (${c.year})`).join('\n')
    return `Certifications:\n${list}\nClick "Preview" on any certificate card in section 05 to view it directly.`
  }

  if (q.includes('theme') || q.includes('dark') || q.includes('light') || q.includes('color')) {
    return 'You can switch between Dark & Light mode and cycle through 4 accent themes (Orange, Cyan, Purple, Emerald) using the buttons in the top navbar!'
  }

  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach') || q.includes('linkedin') || q.includes('github') || q.includes('resume') || q.includes('cv')) {
    return `Email: ${personalData.email}\nLocation: ${personalData.location}\nGitHub: ${personalData.socials.github}\nLinkedIn: ${personalData.socials.linkedin}\nYou can also download the PDF resume from the Hero or Footer QR card.`
  }

  if (q.includes('about') || q.includes('who') || q.includes('hi') || q.includes('hello')) {
    return `${personalData.name} is a ${personalData.role} based in ${personalData.location}. ${aboutData.bio[0]}`
  }

  return `I'm not sure about "${raw.slice(0, 40)}" yet, but I can answer questions about Projects, Skills, Experience, Education, Certifications, Resume, Themes, or Contact info!`
}

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([getInitialMessage()])
  const logRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [messages, typing, open])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    if (trimmed.length > 240) {
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: 'Please keep your question under 240 characters so I can answer quickly.' },
      ])
      return
    }

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)

    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      try {
        const reply = getRaviReply(trimmed)
        setMessages((prev) => [...prev, { role: 'bot', text: reply }])
      } catch {
        setMessages((prev) => [
          ...prev,
          { role: 'bot', text: 'Something went wrong answering that. Please try a quick prompt below.' },
        ])
      } finally {
        setTyping(false)
      }
    }, 360)
  }

  const handleReset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    setTyping(false)
    setMessages([getInitialMessage()])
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
              <p className="chat-subtitle">Local FAQ · No API key exposed</p>
            </div>
            <div className="chat-header-actions">
              <button
                type="button"
                className="chat-reset"
                onClick={handleReset}
                aria-label="Reset chat"
                title="Reset chat"
              >
                ↺
              </button>
              <button
                type="button"
                className="chat-close"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
              >
                ×
              </button>
            </div>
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
              maxLength={240}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, CV..."
              aria-label="Ask a question"
            />
            <button type="submit" className="chat-send" disabled={!input.trim()}>
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-pill btn-magnetic"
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
