import ProjectCard from './ProjectCard.jsx'

// Drawings are placeholders. Swap each `art` for a real screenshot later
// (see the To do list in CLAUDE.md).
const projects = [
  {
    title: 'Healthcare analytics dashboard',
    tags: 'Power BI',
    description:
      'A multi-page dashboard on healthcare operations and finances, built to show what drives billing.',
    points: [
      'KPIs for total billing, patient age and length of stay',
      'Billing by age group, insurer, condition, medication and admission type',
    ],
    background: '#e6ecdc',
    art: (
      <>
        <path fill="#e6ecdc" d="M0 0h340v210H0z" />
        <rect x="46" y="32" width="248" height="158" rx="12" fill="#fdfdf9" />
        <rect x="62" y="48" width="66" height="34" rx="8" fill="#f8e7a8" />
        <rect x="137" y="48" width="66" height="34" rx="8" fill="#dde5d2" />
        <rect x="212" y="48" width="66" height="34" rx="8" fill="#f5d9c8" />
        <g fill="#a8b999">
          <rect x="64" y="104" width="86" height="12" rx="4" />
          <rect x="64" y="124" width="62" height="12" rx="4" />
          <rect x="64" y="144" width="74" height="12" rx="4" />
          <rect x="64" y="164" width="42" height="12" rx="4" />
        </g>
        <circle cx="226" cy="142" r="30" fill="none" stroke="#dde5d2" strokeWidth="17" />
        <circle cx="226" cy="142" r="30" fill="none" stroke="#4a5f46" strokeWidth="17" strokeDasharray="70 189" />
      </>
    ),
  },
  {
    title: 'Public transport data warehouse',
    tags: 'Python · Airflow · Snowflake',
    description:
      'An end-to-end pipeline that brings generated transport data from Excel, MySQL and MongoDB into one warehouse.',
    points: [
      'ETL workflows to extract, clean and transform the data',
      'A star schema with analytical dashboards on top',
    ],
    background: '#fbf1cb',
    art: (
      <>
        <path fill="#fbf1cb" d="M0 0h340v210H0z" />
        <path
          d="M96 52C150 52 130 105 170 105M96 105H244M96 158C150 158 130 105 170 105"
          fill="none"
          stroke="#4a5f46"
          strokeWidth="3"
        />
        <g fill="#fdfdf9" stroke="#4a5f46" strokeWidth="2.5">
          <rect x="44" y="34" width="54" height="36" rx="9" />
          <rect x="44" y="87" width="54" height="36" rx="9" />
          <rect x="44" y="140" width="54" height="36" rx="9" />
        </g>
        <circle cx="170" cy="105" r="24" fill="#eebfa3" stroke="#4a5f46" strokeWidth="2.5" />
        <path
          d="M161 105l6 7 12-14"
          fill="none"
          stroke="#4a5f46"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g stroke="#4a5f46" strokeWidth="2.5">
          <path d="M232 74v62c0 9 14 15 32 15s32-6 32-15V74z" fill="#a8b999" />
          <path d="M232 96c0 8 14 14 32 14s32-6 32-14M232 117c0 8 14 14 32 14s32-6 32-14" fill="none" />
          <ellipse cx="264" cy="74" rx="32" ry="13" fill="#dde5d2" />
        </g>
        <g fill="#a8b999">
          <path d="M56 46h30v4H56zM56 54h20v4H56zM56 99h30v4H56zM56 107h20v4H56zM56 152h30v4H56zM56 160h20v4H56z" />
        </g>
      </>
    ),
  },
  {
    title: 'AskData, an analyst bot',
    tags: 'FastAPI · React · RAG · DuckDB',
    description:
      'A final year team project that lets people question their organization\'s database in everyday language.',
    points: [
      'My largest contribution was the semantic model, which tells the AI what the data means',
      'Covers ingestion, cleaning, modelling and analytics',
    ],
    background: '#cfdac2',
    art: (
      <>
        <path fill="#cfdac2" d="M0 0h340v210H0z" />
        <path
          d="M130 34h148a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14h-4l-2 16-18-16H130a14 14 0 0 1-14-14V48a14 14 0 0 1 14-14z"
          fill="#f8e7a8"
        />
        <rect x="134" y="50" width="136" height="8" rx="4" fill="#4a5f46" />
        <rect x="134" y="67" width="88" height="8" rx="4" fill="#4a5f46" />
        <path
          d="M62 104h150a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14H88l-20 16v-16h-6a14 14 0 0 1-14-14v-52a14 14 0 0 1 14-14z"
          fill="#fdfdf9"
        />
        <g fill="#a8b999">
          <rect x="68" y="144" width="18" height="24" rx="3" />
          <rect x="94" y="132" width="18" height="36" rx="3" />
          <rect x="120" y="120" width="18" height="48" rx="3" fill="#eebfa3" />
        </g>
        <rect x="154" y="126" width="54" height="8" rx="4" fill="#dde5d2" />
        <rect x="154" y="142" width="40" height="8" rx="4" fill="#dde5d2" />
      </>
    ),
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <h2>Featured projects</h2>
      <div className="cards">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
