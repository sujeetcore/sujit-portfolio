import { useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'

const filters = ['All', ...new Set(projects.flatMap((project) => project.tech))]

export default function Projects() {
  const [active, setActive] = useState('All')

  const visible =
    active === 'All'
      ? projects
      : projects.filter((project) => project.tech.includes(active))

  return (
    <div className="page-section page-projects pt-8">
      <div className="page-intro">
        <p className="eyebrow">Selected work</p>
        <h1 className="page-title">My Creative Projects</h1>
        <p className="page-description">
          A selection of the websites and web apps I've worked on. Pick a
          technology to see where I've used it.
        </p>
      </div>

      <div className="project-filters mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              active === filter
                ? 'border-primary bg-primary text-white'
                : 'border-muted/30 text-muted hover:border-primary hover:text-text'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <p className="project-count mt-6 text-sm text-muted" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}
