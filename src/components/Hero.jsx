import { useState } from 'react'
import { ArrowRight, Briefcase, Clock, GraduationCap, Mail } from 'lucide-react'

// The photo lives at public/images/asna.png (background removed, circular crop).
// If it's missing, initials show instead.
export default function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <header id="top" className="hero">
      <div className="hero-text">
        <p className="eyebrow rise">
          <span className="pulse" aria-hidden="true" />
          Open to data roles in Abu Dhabi, Dubai and Sharjah
        </p>
        <h1 className="rise delay-1">
          I turn messy data into <span className="marked">answers</span> people use.
        </h1>
        <p className="lede rise delay-2">
          Data analyst who brings scattered data together, models it, and builds the dashboards and reports teams
          rely on.
        </p>
        <div className="cta rise delay-3">
          <a className="btn btn-primary" href="#projects">
            See my work
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="btn" href="#contact">
            <Mail size={18} aria-hidden="true" />
            Get in touch
          </a>
        </div>
        <ul className="facts rise delay-4">
          <li>
            <Briefcase size={18} aria-hidden="true" />
            Data analyst, BI and data engineering
          </li>
          <li>
            <Clock size={18} aria-hidden="true" />
            Can start in as little as two weeks
          </li>
          <li>
            <GraduationCap size={18} aria-hidden="true" />
            BSc Computer Science, 2022 to 2026
          </li>
        </ul>
      </div>

      <div className="photo-wrap rise delay-2">
        {photoMissing ? (
          <div className="photo photo-initials" role="img" aria-label="Asna Farooqui">
            AF
          </div>
        ) : (
          <img
            className="photo"
            src="/images/asna.png"
            alt="Asna Farooqui"
            onError={() => setPhotoMissing(true)}
          />
        )}
      </div>
    </header>
  )
}
