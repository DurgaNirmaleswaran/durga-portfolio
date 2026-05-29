import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowDownToLine, ArrowRight, BrainCircuit, Mail, Network, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import MagneticButton from './MagneticButton'
import { proofPoints, stats } from '../data/portfolio'

const roles = [
  'AI/ML Engineer',
  'NLP + RAG Systems Builder',
  'Data Visualization Researcher',
  'Research-Driven Software Engineer',
]

const orbitItems = ['RAG', 'NLP', 'HCI-VIS', 'ML Eval', 'D3.js', 'FAISS']

function AnimatedRole() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIdx((v) => (v + 1) % roles.length), 2400)
    return () => clearInterval(timer)
  }, [])

  return (
    <span className="relative inline-flex min-h-[2.25rem] w-full max-w-[22rem] items-center overflow-hidden align-bottom text-sky-200 sm:max-w-[28rem] lg:w-[28rem]">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[idx]}
          initial={{ y: 18, opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -18, opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="absolute left-0 whitespace-nowrap font-semibold"
        >
          {roles[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function NeuralMesh() {
  const reduce = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-70" aria-hidden="true">
      <svg className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 md:h-[52rem] md:w-[52rem]" viewBox="0 0 600 600" fill="none">
        <motion.path
          d="M112 246 C190 112 314 128 384 214 C445 289 484 313 526 262"
          stroke="url(#lineA)"
          strokeWidth="1.2"
          strokeDasharray="8 14"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={reduce ? { pathLength: 1, opacity: 0.35 } : { pathLength: 1, opacity: 0.65 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
        <motion.path
          d="M78 374 C176 318 214 410 303 352 C397 291 438 410 520 350"
          stroke="url(#lineB)"
          strokeWidth="1.2"
          strokeDasharray="7 13"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={reduce ? { pathLength: 1, opacity: 0.3 } : { pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 2.4, delay: 0.2, ease: 'easeInOut' }}
        />
        {[
          [112, 246], [220, 160], [384, 214], [526, 262], [78, 374], [303, 352], [520, 350], [424, 430],
        ].map(([cx, cy], index) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={index % 3 === 0 ? 4.5 : 3.5}
            fill={index % 2 === 0 ? '#7dd3fc' : '#c084fc'}
            initial={{ scale: 0, opacity: 0 }}
            animate={reduce ? { scale: 1, opacity: 0.55 } : { scale: [1, 1.35, 1], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: index * 0.16 }}
          />
        ))}
        <defs>
          <linearGradient id="lineA" x1="112" y1="246" x2="526" y2="262" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="0.5" stopColor="#7dd3fc" stopOpacity="0.8" />
            <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineB" x1="78" y1="374" x2="520" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a78bfa" stopOpacity="0" />
            <stop offset="0.5" stopColor="#c084fc" stopOpacity="0.75" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 lg:px-8">
      <div className="hero-aurora absolute inset-0" />
      <div className="absolute inset-0 grid-bg opacity-45" />
      <NeuralMesh />

      <motion.div
        className="absolute left-[8%] top-28 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
        animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 24, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-12 right-[10%] h-80 w-80 rounded-full bg-violet-500/20 blur-3xl"
        animate={reduce ? undefined : { x: [0, -34, 0], y: [0, -22, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.07] px-4 py-2 text-sm text-slate-200 shadow-2xl shadow-sky-950/20 backdrop-blur-xl light:border-slate-200 light:bg-white/70 light:text-slate-700"
          >
            <Sparkles size={16} className="text-sky-300" />
            <span>AI/ML • NLP/RAG • Data Visualization • Research Engineering</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.36em] text-sky-200/80 light:text-sky-700"
          >
            Durga Nirmaleswaran
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="mx-auto max-w-5xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:mx-0 lg:text-7xl xl:text-[5.6rem] xl:leading-[0.95] light:text-slate-950"
          >
            Building intelligent systems that connect{' '}
            <span className="gradient-text">data, language, and visual understanding.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-6 text-lg text-slate-300 sm:text-xl light:text-slate-700"
          >
            <span className="text-slate-400 light:text-slate-600">I build as a </span>
            <AnimatedRole />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg lg:mx-0 light:text-slate-600"
          >
            MS Computer Science student at UMass Amherst building grounded NLP/RAG systems, interactive visual tools, semantic chart understanding pipelines, and applied ML evaluations on real datasets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48 }}
            className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
            aria-label="Core strengths"
          >
            {proofPoints.map((point) => (
              <span key={point} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-xl light:border-slate-200 light:bg-white/70 light:text-slate-700">
                {point}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <MagneticButton
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-2xl shadow-sky-950/30 transition hover:bg-sky-100 light:bg-slate-950 light:text-white light:hover:bg-slate-800"
            >
              Explore Projects <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
            </MagneticButton>
            <MagneticButton
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/[0.1] light:border-slate-200 light:bg-white light:text-slate-900 light:hover:bg-slate-50"
            >
              <ArrowDownToLine size={18} /> Download Resume
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-300/25 bg-sky-300/[0.08] px-6 py-3 text-sm font-semibold text-sky-100 backdrop-blur-xl transition hover:bg-sky-300/[0.14] light:border-sky-500/25 light:bg-sky-50 light:text-sky-700"
            >
              <Mail size={18} /> Contact
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-br from-sky-400/30 via-violet-500/20 to-fuchsia-500/20 blur-2xl" />
          <div className="glass card-shine relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/65 p-5 sm:p-7 light:border-slate-200 light:bg-white/70">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400 light:text-slate-500">Portfolio signal</p>
                  <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl light:text-slate-950">AI systems with research depth</h2>
                </div>
                <div className="rounded-2xl border border-sky-300/20 bg-sky-300/10 p-3 text-sky-300">
                  <BrainCircuit size={30} />
                </div>
              </div>

              <div className="relative mt-8 min-h-[18rem] overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.14),transparent_54%)]" />
                <div className="relative flex min-h-[15.5rem] items-center justify-center">
                  <motion.div
                    className="absolute h-36 w-36 rounded-full border border-sky-300/20 bg-sky-300/5"
                    animate={reduce ? undefined : { rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute h-56 w-56 rounded-full border border-violet-300/15"
                    animate={reduce ? undefined : { rotate: -360 }}
                    transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-center shadow-2xl shadow-sky-950/30 backdrop-blur-xl light:bg-white/80">
                    <Network className="text-sky-200" size={36} />
                  </div>
                  {orbitItems.map((item, index) => {
                    const angle = (index / orbitItems.length) * Math.PI * 2
                    const x = Math.cos(angle) * 118
                    const y = Math.sin(angle) * 92
                    return (
                      <motion.div
                        key={item}
                        className="absolute rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-xl"
                        style={{ x, y }}
                        animate={reduce ? undefined : { y: [y, y - 7, y], opacity: [0.75, 1, 0.75] }}
                        transition={{ duration: 3 + index * 0.25, repeat: Infinity, delay: index * 0.2 }}
                      >
                        {item}
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  ['AI/ML', 'modeling + eval'],
                  ['NLP/RAG', 'retrieval systems'],
                  ['VIS/HCI', 'semantic charts'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 light:border-slate-200 light:bg-white/70">
                    <p className="text-sm font-semibold text-white light:text-slate-950">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400 light:text-slate-600">{text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="Portfolio proof points">
                {stats.slice(0, 4).map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 light:border-slate-200 light:bg-white/60">
                    <p className="text-xl font-semibold text-white light:text-slate-950">{item.value}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400 light:text-slate-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
