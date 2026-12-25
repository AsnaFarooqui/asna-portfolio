const tools = [
  'Power BI',
  'SQL',
  'Python',
  'Pandas',
  'Excel',
  'Snowflake',
  'Apache Airflow',
  'MySQL',
  'MongoDB',
  'Google Apps Script',
]

export default function Tools() {
  return (
    <section style={{ paddingTop: 0 }}>
      <h2>Tools I work with</h2>
      <ul className="chips">
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </section>
  )
}
