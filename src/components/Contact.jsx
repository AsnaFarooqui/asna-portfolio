import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import Reveal from './Reveal.jsx'

const EMAIL = 'asnafarooqui4@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/asna-farooqui-683890254'
const GITHUB = 'https://github.com/AsnaFarooqui'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setCopyFailed(false)
    } catch {
      setCopyFailed(true)
    }
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="section">
      <Reveal className="contact">
        <p className="kicker">Contact</p>
        <h2>Let's work together</h2>
        <p>
          I'm open to data analyst, BI and data engineering roles in Abu Dhabi, Dubai and Sharjah, and can start in as
          little as two weeks.
        </p>
        <div className="cta">
          <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
            <Mail size={18} aria-hidden="true" />
            Email me
          </a>
          <button className="btn" type="button" onClick={copyEmail}>
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a className="btn" href={LINKEDIN}>
            LinkedIn
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="btn" href={GITHUB}>
            GitHub
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <p className="contact-address">
          {EMAIL}
          {copyFailed && <span className="copy-failed"> Select the address to copy it.</span>}
        </p>
      </Reveal>
    </section>
  )
}
