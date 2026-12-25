import { BookOpen, CircleDot, Gamepad2, NotebookPen, Palette } from 'lucide-react'
import Reveal from './Reveal.jsx'

const interests = [
  { icon: BookOpen, label: 'Reading' },
  { icon: CircleDot, label: 'Table tennis' },
  { icon: Palette, label: 'Art' },
  { icon: NotebookPen, label: 'Journalling' },
  { icon: Gamepad2, label: 'Video games' },
]

export default function Interests() {
  return (
    <section id="interests" className="section">
      <Reveal>
        <p className="kicker">Outside work</p>
        <h2>What I do when I'm not working with data</h2>
      </Reveal>

      <Reveal className="interest-grid" delay={100}>
        {interests.map((item) => {
          const Icon = item.icon
          return (
            <span className="interest" key={item.label}>
              <Icon size={20} aria-hidden="true" />
              {item.label}
            </span>
          )
        })}
      </Reveal>
    </section>
  )
}
