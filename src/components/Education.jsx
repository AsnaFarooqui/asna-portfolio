import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal.jsx'

const coursework = ['Business Intelligence', 'Data Warehousing', 'Data Models and Decisions']

export default function Education() {
  return (
    <section className="section">
      <Reveal>
        <p className="kicker">Education</p>
      </Reveal>
      <Reveal className="education">
        <span className="icon-badge">
          <GraduationCap size={22} aria-hidden="true" />
        </span>
        <div>
          <h2>BSc Computer Science</h2>
          <p className="meta">Institute of Business Administration, Karachi, 2022 to 2026</p>
          <p className="coursework-label">Coursework includes</p>
          <div className="chip-row">
            {coursework.map((course) => (
              <span className="chip" key={course}>
                {course}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
