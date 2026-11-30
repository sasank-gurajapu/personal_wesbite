import { Link, NavLink } from 'react-router-dom'
import { SECTIONS } from '../data.js'
import ThemeToggle from './ThemeToggle.jsx'
import SectionIcon from './SectionIcon.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-title">
        Sasank Gurajapu
      </Link>
      <div className="site-header-right">
        <nav className="site-nav" aria-label="Main navigation">
          {SECTIONS.map((section) => (
            <NavLink
              key={section.path}
              to={section.path}
              aria-label={section.label}
              title={section.label}
              className={({ isActive }) =>
                isActive ? 'site-nav-link site-nav-link-active' : 'site-nav-link'
              }
            >
              <span className="site-nav-icon">
                <SectionIcon name={section.icon} className="site-nav-svg" size={17} />
              </span>
              <span className="site-nav-text">{section.label}</span>
            </NavLink>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
