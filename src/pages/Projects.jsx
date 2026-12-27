import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Code } from 'lucide-react'
import { projects } from '../data/projects.js'

const filters = ['All', ...new Set(projects.flatMap((project) => project.tech))]

function Showcase({ project, number, flipped }) {
  const { title, description, tech, image, github, demo } = project

  return (
    <motion.article
      className="group grid items-center gap-8 md:grid-cols-2 md:gap-12"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
    >
      <div className={`relative ${flipped ? 'md:order-2' : ''}`}>
        <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary to-secondary opacity-20 blur-2xl transition duration-500 group-hover:opacity-60" />
        <div className="relative overflow-hidden rounded-2xl border border-muted/20 bg-card">
          <div className="flex gap-1.5 border-b border-muted/15 px-4 py-3" aria-hidden="true">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-yellow-400" />
            <span className="size-3 rounded-full bg-emerald-400" />
          </div>
          <div className="aspect-video overflow-hidden bg-gradient-to-br from-primary/40 to-secondary/40">
            <img
              src={image}
              alt={`Preview of ${title}`}
              loading="lazy"
              className="size-full object-cover transition duration-700 group-hover:scale-110"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>
        </div>
      </div>

      <div>
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text font-display text-6xl font-extrabold text-transparent">
          {String(number).padStart(2, '0')}
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mt-4 leading-7 text-muted">{description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tech.map((name) => (
            <li key={name} className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm">{name}</li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
          <a href={demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-white transition hover:-translate-y-0.5">
            Live Demo <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-muted/40 px-5 py-2.5 transition hover:-translate-y-0.5 hover:border-primary">
            <Code className="size-4" aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? projects : projects.filter((p) => p.tech.includes(active))

  return (
    <div className="pt-8">
      <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-5xl font-extrabold leading-tight sm:text-7xl">
          My Creative{' '}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Projects</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted sm:text-lg">
          A selection of the websites and web apps I've worked on.
        </p>
      </motion.header>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-b border-muted/20" role="group" aria-label="Filter by technology">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={`relative pb-3 text-sm font-medium ${active === filter ? 'text-text' : 'text-muted hover:text-text'}`}
          >
            {filter}
            {active === filter && (
              <motion.span layoutId="filter-line" className="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-primary to-secondary" />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={active} className="mt-16 space-y-24" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {visible.map((project, i) => (
            <Showcase key={project.id} project={project} number={i + 1} flipped={i % 2 === 1} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
