import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, ExternalLink, Mail, MapPin } from 'lucide-react'
import Navbar from './components/Navbar'
import BackgroundEffects from './components/BackgroundEffects'
import ScrollProgress from './components/ScrollProgress'
import MagneticButton from './components/MagneticButton'
import Hero from './components/Hero'
import SectionHeader from './components/SectionHeader'
import { ProjectCard, PublicationCard, ResearchCard } from './components/Cards'
import ExperienceTimeline from './components/ExperienceTimeline'
import { experiences, projectCategories, projects, publications, research, site, skills } from './data/portfolio'

function About() {
  const strengths = [
    ['AI/ML Systems', 'RAG pipelines, NLP workflows, model evaluation, and evidence-based classification.'],
    ['Research Engineering', 'Semantic chart recovery, HCI-VIS research, reproducible experiments, and technical writing.'],
    ['Real-Data Analysis', 'Large datasets, statistical testing, cross-validation, benchmarking, and careful error analysis.'],
    ['Visual + Software Systems', 'D3.js dashboards, SVG tooling, responsive interfaces, and clear technical storytelling.'],
  ]

  return (
    <section id="about" className="section-pad scroll-mt-24 px-5 lg:px-8" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About"
          title="I build AI, data, and visualization systems with research-grade evaluation."
          description="My work sits between engineering and research: building working systems, testing them on real data, and explaining the technical trade-offs clearly."
          headingId="about-heading"
        />
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="glass rounded-[2rem] p-6 md:p-8"
          >
            <p className="text-base leading-8 text-slate-300 md:text-lg light:text-slate-700">
              I’m an MS Computer Science student at UMass Amherst working across AI/ML, NLP, RAG systems,
              data visualization, semantic chart understanding, large-scale data pipelines, and applied evaluation.
              I’m strongest when a project needs both implementation depth and careful measurement.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-400 light:text-slate-600">
              I’m looking for new-grad software engineering, AI/ML, data, and research engineering roles where I can
              build reliable systems, work with real datasets, and contribute to technically rigorous products or research.
            </p>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2">
            {strengths.map(([title, text], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="glass rounded-[1.75rem] p-6 transition duration-300 hover:border-sky-300/25 hover:shadow-[0_24px_80px_rgba(56,189,248,0.12)]"
              >
                <h3 className="text-lg font-semibold text-white light:text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400 light:text-slate-600">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section-pad scroll-mt-24 relative overflow-hidden px-5 lg:px-8" aria-labelledby="experience-heading">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(56,189,248,0.10),transparent_28rem),radial-gradient(circle_at_82%_38%,rgba(168,85,247,0.10),transparent_30rem)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Featured Experience"
          title="Research, teaching, and engineering experience with practical technical depth."
          description="Roles where I worked across machine learning teaching, semantic visualization research, large-scale data processing, sustainability-focused AI research, and front-end development."
          headingId="experience-heading"
        />
        <ExperienceTimeline items={experiences} />
      </div>
    </section>
  )
}

function Research() {
  return (
    <section id="research" className="section-pad scroll-mt-24 px-5 lg:px-8" aria-labelledby="research-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Research"
          title="Research themes focused on semantics, evidence, infrastructure, and interpretation."
          description="These themes connect my work in AI/ML, visualization, NLP, large-scale data systems, and critical research on AI infrastructure."
          headingId="research-heading"
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {research.map((item, index) => <ResearchCard key={item.title} item={item} index={index} />)}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter((project) => project.filterCategory === activeCategory)
  }, [activeCategory])

  return (
    <section id="projects" className="section-pad scroll-mt-24 px-5 lg:px-8" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Projects"
          title="Project work across AI systems, visualization, ML evaluation, data analytics, systems, and bioinformatics."
          description="The first cards highlight my strongest recruiter signals: RAG/NLP systems, semantic visualization research, real-data evaluation, and interactive software systems."
          headingId="projects-heading"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap justify-center gap-2.5 md:mb-10"
          role="list"
          aria-label="Project category filters"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category
            return (
              <MagneticButton
                key={category}
                as="button"
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                  isActive
                    ? 'border-sky-300/40 bg-sky-300/15 text-sky-100 shadow-[0_0_28px_rgba(56,189,248,0.16)] light:border-sky-500/30 light:bg-sky-50 light:text-sky-700'
                    : 'border-white/10 bg-white/[0.045] text-slate-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white light:border-slate-200 light:bg-white/80 light:text-slate-600 light:hover:text-slate-950'
                }`}
              >
                {category}
              </MagneticButton>
            )
          })}
        </motion.div>

        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((item, index) => (
              <ProjectCard key={item.title} item={item} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section-pad scroll-mt-24 relative overflow-hidden px-5 lg:px-8" aria-labelledby="skills-heading">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(56,189,248,0.10),transparent_30rem),radial-gradient(circle_at_78%_28%,rgba(168,85,247,0.10),transparent_30rem)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Skills"
          title="A focused technical stack for AI/ML, NLP, visualization, evaluation, and research engineering."
          description="Keyword-rich and easy to scan: no fake proficiency bars, just the languages, frameworks, metrics, and tools I use."
          headingId="skills-heading"
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, index) => (
            <motion.article
              key={group.group}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.045 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_24px_80px_rgba(2,6,23,0.28)] backdrop-blur-xl transition duration-300 hover:border-sky-300/30 hover:bg-white/[0.065] hover:shadow-[0_28px_90px_rgba(56,189,248,0.12)] light:border-slate-200 light:bg-white/80 light:shadow-[0_24px_80px_rgba(15,23,42,0.10)]"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-300/10 blur-2xl transition duration-300 group-hover:bg-sky-300/20" />
              <div className="relative">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300/80">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-white light:text-slate-950">{group.group}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-slate-300 light:border-slate-200 light:bg-slate-50 light:text-slate-500">
                    {group.items.length} skills
                  </span>
                </div>

                <p className="min-h-[4.5rem] text-sm leading-6 text-slate-400 light:text-slate-600">{group.summary}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2, scale: 1.035 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs font-medium text-slate-200 transition duration-300 hover:border-sky-300/35 hover:bg-sky-300/10 hover:text-white light:border-slate-200 light:bg-slate-50 light:text-slate-700 light:hover:border-sky-300/50"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Publications() {
  return (
    <section id="publications" className="section-pad scroll-mt-24 relative overflow-hidden px-5 lg:px-8" aria-labelledby="publications-heading">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.10),transparent_30rem),radial-gradient(circle_at_85%_30%,rgba(168,85,247,0.10),transparent_32rem)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Publications"
          title="Selected research submissions, publications, and presented work."
          description="A concise record of work across visualization semantics, NLP sentiment analysis, and deep-learning-based image captioning."
          headingId="publications-heading"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {publications.map((pub, index) => (
            <PublicationCard key={pub.title} pub={pub} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section-pad scroll-mt-24 px-5 lg:px-8" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-4xl text-center">
        <div className="glass rounded-[2rem] p-8 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">Contact</p>
          <h2 id="contact-heading" className="mt-4 text-3xl font-semibold text-white md:text-5xl light:text-slate-950">Open to new-grad SWE, AI/ML, data, and research engineering roles.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300 light:text-slate-600">
            I’m happy to discuss AI/ML systems, NLP/RAG work, data visualization, research engineering, or roles where careful evaluation and strong implementation both matter.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 light:bg-slate-950 light:text-white light:hover:bg-slate-800">
              <Mail size={18} /> Email Durga
            </MagneticButton>
            <MagneticButton href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 light:border-slate-200 light:bg-white light:text-slate-900 light:hover:bg-slate-50">
              <ExternalLink size={18} /> LinkedIn
            </MagneticButton>
            <MagneticButton href={site.github || `mailto:${site.email}?subject=${encodeURIComponent('Portfolio GitHub link request')}`} target={site.github ? '_blank' : undefined} rel={site.github ? 'noreferrer' : undefined} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 light:border-slate-200 light:bg-white light:text-slate-900 light:hover:bg-slate-50">
              <Code2 size={18} /> {site.github ? 'GitHub' : 'Request GitHub'}
            </MagneticButton>
          </div>
          <div className="mt-7 flex items-center justify-center gap-2 text-sm text-slate-400 light:text-slate-500">
            <MapPin size={16} /> {site.location}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      id="main-content" className="relative min-h-screen text-white transition-colors duration-500 light:text-slate-950"
    >
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <BackgroundEffects />
      <ScrollProgress />
      <Navbar theme={theme} onThemeToggle={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))} />
      <Hero />
      <About />
      <Experience />
      <Research />
      <Projects />
      <Skills />
      <Publications />
      <Contact />
      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500 light:border-slate-200 light:text-slate-500">
        © {new Date().getFullYear()} Durga Nirmaleswaran. Built with React, Vite, Tailwind CSS, and Framer Motion.
      </footer>
    </motion.main>
  )
}
