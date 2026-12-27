import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { Code, Smartphone, Star, Zap } from 'lucide-react'
import Button from '../components/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SocialIcons from '../components/SocialIcons.jsx'
import { projects } from '../data/projects.js'
import { skills } from '../data/skills.js'

const roles = ['Aspiring Software Engineer', 'Full Stack Developer', 'Tech Enthusiast']
const tech = skills.flatMap(({ items }) => items)

const services = [
  { icon: Code, title: 'React applications', text: 'Reusable components and clean, readable code.' },
  { icon: Smartphone, title: 'Responsive design', text: 'Layouts that work on phones, tablets and desktops.' },
  { icon: Zap, title: 'Smooth interfaces', text: 'Fast pages with purposeful animation.' },
]

const stars = [
  '-top-3 left-1/2 -translate-x-1/2 size-6 fill-yellow-400 text-yellow-400',
  'top-1/2 -right-2.5 -translate-y-1/2 size-5 fill-secondary text-secondary',
  '-bottom-3 left-1/2 -translate-x-1/2 size-6 fill-primary text-primary',
  'top-1/2 -left-2.5 -translate-y-1/2 size-5 fill-yellow-400 text-yellow-400',
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

export default function Home() {
  const [role, setRole] = useState(0)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    if (reduceMotion) return
    const timer = setInterval(() => setRole((r) => (r + 1) % roles.length), 2500)
    return () => clearInterval(timer)
  }, [reduceMotion])

  return (
    <div className="home-page space-y-28">
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-primary to-secondary"
        style={{ scaleX: scrollYProgress }}
      />

      <section className="grid items-center gap-12 overflow-x-clip pt-8 md:grid-cols-[3fr_2fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-5 inline-flex items-center gap-2 rounded-full border border-muted/20 bg-card/70 px-4 py-2 text-sm text-muted backdrop-blur">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
            Available for internships and opportunities
          </motion.div>

          <motion.div variants={item} className="mb-3 h-6 font-display text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={role} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                {roles[role]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.h1 variants={item} className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            Turning Ideas into{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Modern Digital Experiences.
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-xl leading-7 text-muted sm:text-lg">
            Hi, I'm <strong className="text-text">Sujit Sah</strong>, a Full Stack Developer from Kathmandu,
            Nepal, passionate about building modern, responsive and user-friendly web applications using
            React.js, Django and PostgreSQL.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
            <Button to="/projects">View My Projects</Button>
            <Button to="/contact" variant="outline">Contact Me</Button>
          </motion.div>

          <motion.div variants={item} className="mt-7">
            <SocialIcons />
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto my-8 w-60 sm:w-80"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="absolute -inset-3 rounded-full bg-gradient-to-br from-primary to-secondary blur-2xl"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <div className="relative grid aspect-square place-items-center overflow-hidden rounded-full border-4 border-primary bg-card">
            <span className="font-display text-6xl font-bold text-muted">SS</span>
            <img
              src="/images/profile.jpg"
              alt="Sujit Sah"
              className="absolute inset-0 size-full object-cover"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>

          <motion.div
            className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-primary/50"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            {stars.map((position) => (
              <Star key={position} className={`absolute ${position}`} />
            ))}
          </motion.div>
        </motion.div>
      </section>

      <div className="overflow-hidden border-y border-muted/15 py-5" aria-hidden="true">
        <motion.ul
          className="flex w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        >
          {[...tech, ...tech].map((name, i) => (
            <li key={i} className="mr-4 rounded-full border border-muted/20 bg-card px-5 py-2 text-sm">
              {name}
            </li>
          ))}
        </motion.ul>
      </div>

      <Reveal>
        <SectionTitle title="What I do" />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <motion.div key={title} whileHover={{ y: -8 }} className="rounded-2xl border border-muted/15 bg-card p-6 transition-colors hover:border-primary">
              <Icon className="text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-display font-semibold">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </motion.div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <SectionTitle title="Skills" text="The tools I work with." />
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map(({ group, items }) => (
            <div key={group} className="rounded-2xl border border-muted/15 bg-card p-5">
              <h3 className="font-display font-semibold">{group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((name) => (
                  <motion.li key={name} whileHover={{ scale: 1.1 }} className="rounded-full bg-primary/15 px-3 py-1 text-sm">
                    {name}
                  </motion.li>
                ))}
              </ul>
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
        <div className="mt-8 text-center">
          <Button to="/projects" variant="outline">See all projects</Button>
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
