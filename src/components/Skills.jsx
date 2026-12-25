const skills = [
  {
    term: 'Analysis and BI',
    detail: 'Dashboards, KPI monitoring, data visualization, financial data analysis',
  },
  {
    term: 'Data engineering',
    detail: 'ETL pipelines, data warehousing, semantic data modelling',
  },
  {
    term: 'Automation',
    detail: 'REST APIs, Plaid API, Google Workspace, workflow automation',
  },
  {
    term: 'Business and development',
    detail: 'Process, cost-benefit and competitive analysis, FastAPI, React, Git, AWS',
  },
]

export default function Skills() {
  return (
    <div>
      <h2>Skills</h2>
      <dl>
        {skills.map((skill) => (
          <div key={skill.term}>
            <dt>{skill.term}</dt>
            <dd>{skill.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
