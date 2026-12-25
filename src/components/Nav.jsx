import { Mail } from 'lucide-react'

export default function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <a className="brand" href="#top">
        Asna Farooqui
      </a>
      <div className="nav-links">
        <a href="#strengths">Strengths</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
      </div>
      <a className="btn btn-small" href="#contact">
        <Mail size={16} aria-hidden="true" />
        Contact
      </a>
    </nav>
  )
}
