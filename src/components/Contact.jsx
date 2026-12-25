import { useState } from 'react'

const EMAIL = 'asnafarooqui4@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/asna-farooqui-683890254'

export default function Contact() {
  const [copyLabel, setCopyLabel] = useState('Copy email')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopyLabel('Copied')
    } catch {
      setCopyLabel('Select the address to copy')
    }
    setTimeout(() => setCopyLabel('Copy email'), 2000)
  }

  return (
    <section id="contact">
      <div className="in">
        <h2>Let's work together</h2>
        <p>
          I'm open to data analyst, BI and data engineering roles in Abu Dhabi, Dubai and Sharjah, and can start in as
          little as two weeks.
        </p>
        <div className="go">
          <a className="b m" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button className="b" type="button" onClick={copyEmail}>
            {copyLabel}
          </button>
          <a className="b" href={LINKEDIN}>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
