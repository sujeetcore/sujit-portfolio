import { motion } from 'framer-motion'
import { Code, Download, GraduationCap, Lightbulb, Rocket, School, Sparkles, Target } from 'lucide-react'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { skills } from '../data/skills.js'

const timeline = [
  {
    icon: GraduationCap,
    title: 'Bachelor of Information Technology (Hons), Year 3, Semester 5',
    place: 'Texas College of Management & IT, affiliated with Lincoln University College Malaysia',
    text: 'Studying subjects including Software Engineering, Web Technology, Database Management Systems, AI and System Analysis and Design.',
  },
  {
    icon: School,
    title: 'Higher Secondary Education (+2), Science Stream',
    place: 'St. Lawrence College, Kathmandu, Nepal',
    text: 'Completed higher secondary education, building a strong foundation in computer science and technology.',
  },
  {
    icon: School,
    title: 'School Level (SEE)',
    place: 'Shree Deurali Secondary School, Bardibash, Mahottari, Nepal',
    text: 'Completed secondary-level education under the National Examination Board (NEB), Nepal.',
  },
  {
    icon: Rocket,
    title: 'Building with React',
    place: 'Personal projects',
    text: 'Creating responsive interfaces with React, Vite and Tailwind CSS, Django Framework.',
  },
  {
    icon: Code,
    title: 'Started web development',
    place: 'Self-learning and coursework',
    text: 'Learned the basics of HTML, CSS and JavaScript.',
  },
]

const details = [
  { icon: Sparkles, title: 'Technical interests', text: 'Frontend development, UI design and AI-powered web apps.' },
  { icon: Target, title: 'Career goals', text: 'To join a team as a frontend developer and grow into building complete products.' },
  { icon: Lightbulb, title: 'Personal strengths', text: 'Quick to learn, patient with debugging and comfortable working in a team.' },
]

const card = 'rounded-2xl border border-muted/15 bg-card p-6 transition-colors hover:border-primary/60'

export default function About() {
  return (
    <div className="space-y-24">
      <section className="grid items-center gap-12 pt-8 md:grid-cols-[2fr_3fr]">
        <motion.div
          className="relative mx-auto w-64 sm:w-72"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
          transition={{ duration: 0.6, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
          whileHover={{ scale: 1.03 }}
        >
          <motion.div
            className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary to-secondary blur-2xl"
            animate={{ opacity: [0.25, 0.6, 0.25] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl p-1">
            <motion.div
              className="absolute -inset-1/2 bg-[conic-gradient(#2563EB,#7C3AED,transparent,#2563EB)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />
            <div className="relative grid size-full place-items-center overflow-hidden rounded-[1.25rem] bg-card">
              <span className="font-display text-6xl font-bold text-muted">SS</span>
              <img
                src="/images/profile.jpg"
                alt="Sujit Sah"
                className="absolute inset-0 size-full object-cover"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            A little about me
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Building for the web with{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              care and curiosity.
            </span>
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-muted sm:text-lg">
            I'm Sujit Sah, a Bachelor of Information Technology student and aspiring Full Stack Developer.
            I love transforming ideas into modern, responsive and user-friendly web applications
            with clean design and efficient code.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/Sujit-Sah-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Download className="size-4" aria-hidden="true" /> Download CV
            </a>
            <Button to="/projects" variant="outline">View My Projects</Button>
          </div>
        </motion.div>
      </section>

      <Reveal>
        <SectionTitle title="My journey" text="My education and web development experience." />
        <ol className="space-y-6 border-l-2 border-primary/30 pl-8">
          {timeline.map(({ icon: Icon, title, place, text }) => (
            <motion.li
              key={title}
              className="relative"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="absolute top-6 -left-[49px] grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className={card}>
                <h3 className="font-display font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-primary">{place}</p>
                <p className="mt-2 text-muted">{text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="grid gap-5 md:grid-cols-3">
        {details.map(({ icon: Icon, title, text }) => (
          <motion.div key={title} whileHover={{ y: -8 }} className={card}>
            <Icon className="text-primary" aria-hidden="true" />
            <h2 className="mt-4 font-display font-semibold">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </motion.div>
        ))}
      </Reveal>

      <Reveal>
        <SectionTitle title="Technologies I work with" />
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map(({ group, items }) => (
            <div key={group} className={card}>
              <h3 className="font-display font-semibold">{group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((name) => (
                  <li key={name} className="rounded-full bg-primary/15 px-3 py-1 text-sm">{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
