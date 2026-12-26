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
    <div className="home-page">
      <section className="grid items-center gap-12 pt-8 md:grid-cols-[3fr_2fr]">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <div className="availability mb-5 inline-flex items-center gap-2 rounded-full border border-muted/20 bg-card/70 px-4 py-2 text-sm font-medium text-muted backdrop-blur">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            Available for internships and opportunities
          </div>
          <p className="hero-kicker mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Full Stack Developer | React.js Enthusiast | Open Source Contributor
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[0.98] sm:text-6xl">
            I build thoughtful digital experiences.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Hi, I'm <strong className="font-semibold text-text">Sujit Sah</strong>, a React.js developer in Kathmandu,
            Nepal, creating fast, responsive interfaces that turn ideas into practical products.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/projects">View My Projects</Button>
            <Button to="/contact" variant="outline">Contact Me</Button>
          </div>
          <div className="mt-7">
            <SocialIcons />
          </div>
          <ul className="mt-7 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <li key={badge} className="rounded-full border border-muted/20 bg-card/60 px-4 py-1.5 text-sm backdrop-blur">
                {badge}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity }} className="hero-photo mx-auto w-64 rounded-[2.25rem] bg-gradient-to-br from-primary to-secondary p-[2px] sm:w-80">
          <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[2.15rem] bg-card">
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