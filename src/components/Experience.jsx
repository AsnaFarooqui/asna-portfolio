import { Briefcase } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Reveal>
        <p className="kicker">Experience</p>
      </Reveal>

      <div className="experience">
        <Reveal className="experience-main">
          <span className="icon-badge">
            <Briefcase size={22} aria-hidden="true" />
          </span>
          <h2>Automation and App Development Associate</h2>
          <p className="meta">Counselling Cultures Inc., April 2025 to present</p>
          <p>
            I reviewed how the company handled bookkeeping, transactions, admin costs and client onboarding, then
            compared software and integration options on cost and function.
          </p>
          <p>
            From that I designed and built a financial data system with Google Apps Script, Google Sheets, APIs and a
            database. It replaces much of the manual statement collection and data entry, and its only added platform
            cost is the Plaid subscription.
          </p>
          <p>I also ran a competitor analysis that informed marketing and app development priorities.</p>
        </Reveal>

        <div className="experience-stats">
          <Reveal className="stat stat-butter" delay={120}>
            <span className="stat-number">15+</span>
            <span>clients supported by the system</span>
          </Reveal>
          <Reveal className="stat" delay={220}>
            <span className="stat-number">1,000–10,000</span>
            <span>transaction rows per client, approximately</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
