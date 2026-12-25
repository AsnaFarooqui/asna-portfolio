import { Code, Database, LayoutDashboard, Zap } from 'lucide-react'
import Reveal from './Reveal.jsx'

const areas = [
  {
    icon: LayoutDashboard,
    title: 'Analysis and BI',
    detail: 'Dashboards, KPI monitoring, data visualization, financial data analysis',
    tools: ['Power BI', 'Excel', 'Pandas', 'SQL', 'Python'],
  },
  {
    icon: Database,
    title: 'Data engineering',
    detail: 'ETL pipelines, data warehousing, semantic data modelling',
    tools: ['Snowflake', 'Apache Airflow', 'MySQL', 'MongoDB'],
  },
  {
    icon: Zap,
    title: 'Automation',
    detail: 'REST APIs, Plaid API, Google Workspace, workflow automation',
    tools: ['Google Apps Script', 'REST APIs', 'Plaid API', 'Google Workspace'],
  },
  {
    icon: Code,
    title: 'Business and development',
    detail: 'Process, cost-benefit and competitive analysis, FastAPI, React, Git, AWS',
    tools: ['FastAPI', 'React', 'Git', 'AWS'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal>
        <p className="kicker">Skills</p>
        <h2>Tools I work with</h2>
      </Reveal>

      <div className="skill-grid">
        {areas.map((area, index) => {
          const Icon = area.icon
          return (
            <Reveal key={area.title} className="skill" delay={index * 80}>
              <span className="icon-badge">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{area.title}</h3>
              <p className="meta">{area.detail}</p>
              <div className="chip-row">
                {area.tools.map((tool) => (
                  <span className="chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
