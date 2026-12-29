import { ArrowRight } from 'lucide-react'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'

// Visuals are built from the project facts in the CV, not decorative drawings.
// Swap any of them for a screenshot later (see CLAUDE.md).
function HealthVisual() {
  return (
    <div className="visual">
      <div className="kpi-row">
        <span className="kpi">Total billing</span>
        <span className="kpi">Patient age</span>
        <span className="kpi">Length of stay</span>
      </div>
      <p className="visual-label">Billing broken down by</p>
      <div className="chip-row">
        <span className="chip">Age group</span>
        <span className="chip">Insurer</span>
        <span className="chip">Condition</span>
        <span className="chip">Medication</span>
        <span className="chip">Admission type</span>
      </div>
    </div>
  )
}

function TransportVisual() {
  return (
    <div className="visual">
      <div className="flow">
        <div className="flow-stack">
          <span className="node">Excel</span>
          <span className="node">MySQL</span>
          <span className="node">MongoDB</span>
        </div>
        <ArrowRight size={20} aria-hidden="true" className="flow-arrow" />
        <span className="node node-strong">Python and Airflow ETL</span>
        <ArrowRight size={20} aria-hidden="true" className="flow-arrow" />
        <span className="node node-strong">Snowflake star schema</span>
        <ArrowRight size={20} aria-hidden="true" className="flow-arrow" />
        <span className="node">Dashboards</span>
      </div>
    </div>
  )
}

function AskDataVisual() {
  return (
    <div className="visual">
      <div className="flow flow-vertical">
        <span className="node">A question in everyday language</span>
        <ArrowRight size={20} aria-hidden="true" className="flow-arrow flow-arrow-down" />
        <span className="node node-strong">Semantic model: what the data means</span>
        <ArrowRight size={20} aria-hidden="true" className="flow-arrow flow-arrow-down" />
        <span className="node">Answer from the database</span>
      </div>
    </div>
  )
}

const projects = [
  {
    number: '01',
    title: 'Healthcare analytics dashboard',
    tags: ['Power BI'],
    description:
      'A multi-page dashboard on healthcare operations and finances, built to show what drives billing.',
    points: [
      'KPIs for total billing, patient age and length of stay',
      'Billing by age group, insurer, condition, medication and admission type',
    ],
    visual: <HealthVisual />,
  },
  {
    number: '02',
    title: 'Public transport data warehouse',
    tags: ['Python', 'Airflow', 'Snowflake'],
    description:
      'An end-to-end pipeline that brings generated transport data from Excel, MySQL and MongoDB into one warehouse.',
    points: [
      'ETL workflows to extract, clean and transform the data',
      'A star schema with analytical dashboards on top',
    ],
    link: { href: 'https://github.com/AsnaFarooqui/dwh_project', label: 'View code on GitHub' },
    visual: <TransportVisual />,
  },
  {
    number: '03',
    title: 'AskData, an analyst bot',
    tags: ['FastAPI', 'React', 'RAG', 'DuckDB'],
    description:
      "A final year team project that lets people question their organization's database in everyday language.",
    points: [
      'My largest contribution was the semantic model, which tells the AI what the data means',
      'Covers ingestion, cleaning, modelling and analytics',
    ],
    link: { href: 'https://github.com/SaadThaplawala/AskData', label: 'View team repository on GitHub' },
    visual: <AskDataVisual />,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal>
        <p className="kicker">Selected work</p>
        <h2>Featured projects</h2>
      </Reveal>

      <div className="project-list">
        {projects.map((project) => (
          <Reveal key={project.number}>
            <ProjectCard {...project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
