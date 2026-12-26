import { motion, useReducedMotion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle.jsx'
import { skills } from '../data/skills.js'

const timeline = [
  {
    title: 'BIT, Year 3, Semester 5',
    place: 'Texas College of Management & IT, affiliated with Lincoln University College',
    text: 'Studying subjects including Web Technology, Database Management Systems, AI and System Analysis and Design.',
  },
  {
    title: 'Building with React',
    place: 'Personal projects',
    text: 'Creating responsive interfaces with React, Vite and Tailwind CSS.',
  },
  {
    title: 'Started web development',
    place: 'Self-learning and coursework',
    text: 'Learned the basics of HTML, CSS and JavaScript.',
  },
]

const details = [
  { title: 'Technical interests', text: 'Frontend development, UI design and AI-powered web apps.' },
  { title: 'Career goals', text: 'To join a team as a frontend developer and grow into building complete products.' },
  { title: 'Personal strengths', text: 'Quick to learn, patient with debugging and comfortable working in a team.' },
]

const card = 'rounded-2xl border border-muted/15 bg-card p-5'

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="space-y-20">
      <section className="grid items-center gap-10 pt-8 md:grid-cols-[1fr_2fr]">
        <div className="relative mx-auto grid aspect-square w-64 place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary">
          <span className="font-display text-6xl font-bold text-white">SS</span>
          <img
            src="/images/profile.jpg"
            alt="Sujit Sah"
            className="absolute inset-0 size-full object-cover"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </div>
        <div>
          <h1 className="font-display text-4xl font-bold">About me</h1>
          <p className="mt-4 text-muted">
            I'm Sujit Sah, a Bachelor of Information Technology student and
            frontend developer. I enjoy turning ideas into websites that are
            clear, fast and comfortable to use on any screen.
          </p>
          <a
            href="/Sujit-Sah-CV.pdf"
            download
            className="mt-6 inline-block rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            Download CV
          </a>
        </div>
      </section>

      <section>
        <SectionTitle title="My journey" text="Education and web development, newest first." />
        <ol className="space-y-8 border-l-2 border-primary/40 pl-6">
          {timeline.map((item) => (
            <motion.li
              key={item.title}
              className="relative"
              initial={reduceMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-secondary" />
              <h3 className="font-display font-semibold">{item.title}</h3>
              <p className="text-sm text-primary">{item.place}</p>
              <p className="mt-1 text-muted">{item.text}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {details.map(({ title, text }) => (
          <div key={title} className={card}>
            <h2 className="font-display font-semibold">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </div>
        ))}
      </section>

      <section>
        <SectionTitle title="Technologies I work with" />
        <ul className="flex flex-wrap gap-3">
          {skills.flatMap(({ items }) => items).map((item) => (
            <li key={item} className="rounded-full border border-muted/20 bg-card px-4 py-2 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}