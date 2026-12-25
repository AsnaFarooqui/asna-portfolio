import { Database, Layers, LayoutDashboard, Zap } from 'lucide-react'
import Reveal from './Reveal.jsx'

const strengths = [
  {
    icon: LayoutDashboard,
    title: 'Dashboards people open',
    text: 'Multi-page Power BI dashboards and KPI monitoring, from billing drivers to operations.',
    proof: 'Healthcare analytics dashboard',
    href: '#projects',
  },
  {
    icon: Database,
    title: 'Pipelines and warehouses',
    text: 'ETL workflows in Python and Airflow that bring Excel, MySQL and MongoDB data into Snowflake.',
    proof: 'Public transport data warehouse',
    href: '#projects',
  },
  {
    icon: Zap,
    title: 'Automation that replaces manual work',
    text: 'A financial data system built with Google Apps Script, APIs and a database. It replaces much of the manual statement collection and data entry.',
    proof: 'Counselling Cultures',
    href: '#experience',
  },
  {
    icon: Layers,
    title: 'Semantic modelling',
    text: 'Defining what the data means so an AI analyst bot can answer plain-English questions correctly.',
    proof: 'AskData',
    href: '#projects',
  },
]

export default function Strengths() {
  return (
    <section id="strengths" className="section">
      <Reveal>
        <p className="kicker">Where I'm strongest</p>
        <h2>Four things I do well, each backed by work below.</h2>
      </Reveal>

      <div className="strength-grid">
        {strengths.map((item, index) => {
          const Icon = item.icon
          return (
            <Reveal key={item.title} className="strength" delay={index * 90}>
              <span className="icon-badge">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a className="proof" href={item.href}>
                {item.proof}
                <span aria-hidden="true">→</span>
              </a>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
