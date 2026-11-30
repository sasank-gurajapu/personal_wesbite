import { Link } from 'react-router-dom'
import { SECTIONS } from '../data.js'
import SectionIcon from './SectionIcon.jsx'

export default function SectionNav() {
  return (
    <nav className="section-grid">
      {SECTIONS.map((section) => (
        <Link key={section.path} to={section.path} className="section-card">
          <span className="section-title">
            <SectionIcon name={section.icon} className="section-card-icon" size={19} />
            <span>{section.label}</span>
          </span>
          <span className="section-subtitle">{section.subtitle}</span>
          <span className="section-arrow">→</span>
        </Link>
      ))}
    </nav>
  )
}
