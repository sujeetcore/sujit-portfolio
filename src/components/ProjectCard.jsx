import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  const { title, description, tech, image, github, demo } = project

  return (
    <motion.article whileHover={{ y: -8 }} className="flex flex-col overflow-hidden rounded-2xl border border-muted/15 bg-card shadow-lg transition-colors hover:border-primary/60">
      <div className="aspect-video bg-gradient-to-br from-primary/40 to-secondary/40">
        <img
          src={image}
          alt={`Screenshot of ${title}`}
          loading="lazy"
          className="size-full object-cover"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li key={item} className="rounded-full bg-primary/15 px-3 py-1 text-xs">{item}</li>
          ))}
        </ul>
        <div className="mt-auto flex gap-5 pt-5 text-sm font-semibold">
          <a href={github} target="_blank" rel="noreferrer" className="hover:text-primary">GitHub</a>
          <a href={demo} target="_blank" rel="noreferrer" className="hover:text-primary">Live demo</a>
        </div>
      </div>
    </motion.article>
  )
}