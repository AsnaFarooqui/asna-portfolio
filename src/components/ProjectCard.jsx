export default function ProjectCard({ title, tags, description, points, background, art }) {
  return (
    <article>
      <svg viewBox="0 0 340 210" style={{ background }} aria-hidden="true">
        {art}
      </svg>
      <div>
        <h3>{title}</h3>
        <span className="tags">{tags}</span>
        <p>{description}</p>
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
