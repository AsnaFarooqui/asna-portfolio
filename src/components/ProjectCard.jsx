import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ number, title, tags, description, points, visual, link }) {
  return (
    <article className="project">
      <div className="project-text">
        <span className="project-number">{number}</span>
        <h3>{title}</h3>
        <div className="chip-row">
          {tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <p>{description}</p>
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {link && (
          <a className="project-link" href={link.href} aria-label={`${link.label}: ${title}`}>
            {link.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="project-visual">{visual}</div>
    </article>
  )
}
