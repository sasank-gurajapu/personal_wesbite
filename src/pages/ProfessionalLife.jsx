import { SUMMARY, EDUCATION, EXPERIENCES, RECENT_PROJECTS, SIDE_PROJECTS, PUBLICATIONS } from '../professionalData.js'
import HorizontalTimeline from '../components/HorizontalTimeline.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

const JUMP_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'recent-projects', label: 'Recent Projects' },
  { id: 'side-projects', label: 'Side Projects' },
  { id: 'publications', label: 'Publications' },
]

// Scroll in-page without touching the URL (a #hash would go through React Router).
function jumpTo(e, id) {
  e.preventDefault()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}

export default function ProfessionalLife() {
  return (
    <div className="content">
      <div className="page-title-row">
        <h1 className="page-title">Professional Life</h1>
        <a className="resume-cta" href="/resume.pdf" download="Sasank_Gurajapu_Resume.pdf">
          Download Resume
        </a>
      </div>
      <p className="page-description">{SUMMARY}</p>

      <nav className="jump-links" aria-label="On this page">
        {JUMP_LINKS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="jump-link" onClick={(e) => jumpTo(e, id)}>
            {label}
          </a>
        ))}
      </nav>

      <section className="experience-section" id="experience">
        <h2 className="section-heading">Experience & Education</h2>
        <HorizontalTimeline education={EDUCATION} experiences={EXPERIENCES} />
      </section>

      <section className="side-projects-section" id="recent-projects">
        <h2 className="section-heading">Recent Projects</h2>
        <div className="project-grid">
          {RECENT_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="side-projects-section" id="side-projects">
        <h2 className="section-heading">Side Projects</h2>
        <div className="project-grid">
          {SIDE_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="publications-section" id="publications">
        <h2 className="section-heading">Publications</h2>
        <ul className="publication-list">
          {PUBLICATIONS.map((pub) => (
            <li key={pub.id} className="publication-item">
              <a href={pub.href} target="_blank" rel="noreferrer" className="publication-title">
                {pub.title}
              </a>
              <span className="publication-venue">{pub.venue}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
