import { motion } from 'framer-motion'
import Button from '../components/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SocialIcons from '../components/SocialIcons.jsx'
import { projects } from '../data/projects.js'
import { skills } from '../data/skills.js'

const badges = ['React.js', 'JavaScript', 'Tailwind CSS', 'Vite']

export default function Home() {
  return (
    <div className="space-y-24">
      <section className="grid items-center gap-12 pt-8 md:grid-cols-[3fr_2fr]">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            Sujit Sah
          </h1>
          <p className="mt-3 bg-gradient-to-r from-primary to-secondary bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl">
            Frontend Developer | React.js Developer
          </p>
          <p className="mt-5 max-w-lg text-muted">
            I'm a BIT student in Nepal who builds responsive, easy-to-use web
            applications with React and Tailwind CSS.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/projects">View My Projects</Button>
            <Button to="/contact" variant="outline">Contact Me</Button>
          </div>
          <div className="mt-8">
            <SocialIcons />
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <li key={badge} className="rounded-full border border-muted/20 bg-card/60 px-4 py-1.5 text-sm backdrop-blur">
                {badge}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity }} className="mx-auto w-64 rounded-full bg-gradient-to-br from-primary to-secondary p-1 sm:w-80">
          <div className="relative grid aspect-square place-items-center overflow-hidden rounded-full bg-card">
            <span className="font-display text-6xl font-bold text-muted">SS</span>
            <img
              src="/images/profile.jpg"
              alt="Sujit Sah"
              className="absolute inset-0 size-full object-cover"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>
        </motion.div>
      </section>

      <Reveal>
        <SectionTitle title="Skills" text="The tools I work with." />
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map(({ group, items }) => (
            <div key={group} className="rounded-2xl border border-muted/15 bg-card p-5">
              <h3 className="font-display font-semibold">{group}</h3>
              <p className="mt-2 text-muted">{items.join(', ')}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <SectionTitle title="Featured projects" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Reveal>

      <Reveal className="rounded-3xl border border-muted/15 bg-gradient-to-r from-primary/20 to-secondary/20 p-10 text-center">
        <h2 className="font-display text-3xl font-bold">Have a project in mind?</h2>
        <p className="mt-2 mb-6 text-muted">Tell me what you need and let's talk about it.</p>
        <Button to="/contact">Contact Me</Button>
      </Reveal>
    </div>
  )
}