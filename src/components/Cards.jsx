import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useState } from 'react'
import { BookOpen, Code2, ExternalLink, Microscope, Sparkles } from 'lucide-react'
import Chip from './Chip'
import MagneticButton from './MagneticButton'
import { site } from '../data/portfolio'

export function ExperienceCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="glass card-shine rounded-3xl p-6"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{item.role}</h3>
          <p className="mt-1 text-sm text-sky-200">{item.org}</p>
        </div>
        <span className="rounded-full bg-white/[0.07] px-3 py-1 text-xs text-slate-300">{item.time}</span>
      </div>
      <p className="leading-7 text-slate-300">{item.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {item.tags.map((tag) => <Chip key={tag}>{tag}</Chip>)}
      </div>
    </motion.article>
  )
}

export function ResearchCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_22px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-300 hover:border-violet-300/25 hover:shadow-[0_28px_100px_rgba(168,85,247,0.13)]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-violet-400/16 blur-3xl" />
        <div className="absolute -bottom-20 left-0 h-44 w-44 rounded-full bg-sky-400/12 blur-3xl" />
      </div>

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-300/10 text-violet-100">
          <Microscope size={20} />
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
          {item.signal}
        </span>
      </div>

      <div className="relative mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200">Research theme</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight text-white light:text-slate-950">{item.title}</h3>
        <p className="mt-4 leading-7 text-slate-300 light:text-slate-600">{item.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {item.focus.map((tag) => <Chip key={tag}>{tag}</Chip>)}
        </div>
      </div>
    </motion.article>
  )
}

export function PublicationCard({ pub, index }) {
  const badgeStyles = {
    Submitted: 'border-amber-300/25 bg-amber-300/10 text-amber-100',
    Published: 'border-emerald-300/25 bg-emerald-300/10 text-emerald-100',
    Presented: 'border-sky-300/25 bg-sky-300/10 text-sky-100',
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.48, delay: index * 0.06 }}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-[0_22px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-300 hover:border-sky-300/25 hover:shadow-[0_28px_100px_rgba(56,189,248,0.13)]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute -right-20 top-0 h-52 w-52 rounded-full bg-sky-400/14 blur-3xl" />
        <div className="absolute -bottom-24 left-8 h-44 w-44 rounded-full bg-violet-400/12 blur-3xl" />
      </div>

      <div className="relative flex flex-wrap items-center gap-3">
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyles[pub.status] || 'border-white/10 bg-white/[0.06] text-slate-200'}`}>
          {pub.status}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-slate-300">
          <BookOpen size={14} /> {pub.venue}
        </span>
      </div>

      <div className="relative mt-5">
        <h3 className="text-2xl font-semibold leading-tight text-white light:text-slate-950">{pub.title}</h3>
        <p className="mt-4 leading-7 text-slate-300 light:text-slate-600">{pub.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {pub.keywords.map((keyword) => <Chip key={keyword}>{keyword}</Chip>)}
        </div>
      </div>
    </motion.article>
  )
}


function ProjectVisual({ item, index }) {
  const dots = Array.from({ length: 7 }, (_, i) => i)

  return (
    <div
      className="relative h-44 overflow-hidden border-b border-white/10 bg-slate-950/80 p-5 sm:h-48"
      role="img"
      aria-label={`${item.title} visual summary: ${item.visual}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(56,189,248,0.20),transparent_34%),radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.16),transparent_32%),linear-gradient(135deg,rgba(15,23,42,0.94),rgba(2,6,23,0.98))]" />
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-sky-400/16 blur-3xl transition duration-500 group-hover:bg-violet-400/20" />
      <div className="absolute -bottom-12 left-8 h-32 w-32 rounded-full bg-fuchsia-400/10 blur-3xl" />

      <div className="relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-200">
            {item.category}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-300/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.9)]" /> {item.priority || 'Project'}
          </span>
        </div>

        <div className="relative h-14 sm:h-16">
          <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 300 80" fill="none" aria-hidden="true">
            <path d="M25 54 C75 10, 115 74, 158 33 S240 18, 276 52" stroke="rgba(125,211,252,0.55)" strokeWidth="1.5" />
            <path d="M34 26 C86 58, 128 15, 178 48 S230 64, 270 25" stroke="rgba(216,180,254,0.34)" strokeWidth="1.2" />
            {dots.map((dot) => (
              <circle
                key={dot}
                cx={28 + dot * 41}
                cy={dot % 2 === 0 ? 52 - (index % 3) * 4 : 25 + (index % 4) * 4}
                r="3.5"
                fill="rgba(226,232,240,0.85)"
              />
            ))}
          </svg>
        </div>

        <div>
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-slate-500">
            <Sparkles size={13} className="text-sky-300" /> Project signal
          </p>
          <p className="mt-2 text-base font-semibold text-slate-100 sm:text-lg">{item.visual}</p>
        </div>
      </div>
    </div>
  )
}

export function ProjectCard({ item, index }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 150, damping: 20, mass: 0.45 })
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 150, damping: 20, mass: 0.45 })
  const [spot, setSpot] = useState({ x: 50, y: 50 })
  const requestHref = `mailto:${site.email}?subject=${encodeURIComponent(`Project link request: ${item.title}`)}`
  const codeHref = item.github || requestHref
  const detailHref = item.demo || requestHref

  function move(e) {
    if (reduce || window.innerWidth < 1024) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    mx.set(px)
    my.set(py)
    setSpot({ x: px * 100, y: py * 100 })
  }

  function leave() {
    mx.set(0.5)
    my.set(0.5)
    setSpot({ x: 50, y: 50 })
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.99 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.035, 0.18), ease: 'easeOut' }}
      whileHover={reduce ? undefined : { y: -6 }}
      onMouseMove={move}
      onMouseLeave={leave}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] shadow-[0_18px_60px_rgba(0,0,0,0.20)] backdrop-blur-xl transition duration-300 hover:border-sky-300/25 hover:shadow-[0_26px_90px_rgba(56,189,248,0.12)] light:border-slate-200 light:bg-white/86 light:shadow-[0_18px_60px_rgba(15,23,42,0.09)]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(125,211,252,0.16), transparent 34%)` }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-sky-300/14 via-transparent to-violet-400/14" />
      </div>

      <ProjectVisual item={item} index={index} />

      <div className="relative flex flex-1 flex-col p-5 sm:p-6 [transform:translateZ(14px)]">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold leading-tight text-white sm:text-2xl light:text-slate-950">{item.title}</h3>
          <span className="mt-1 shrink-0 rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-slate-400 light:bg-slate-100 light:text-slate-500">{String(index + 1).padStart(2, '0')}</span>
        </div>

        <p className="text-sm leading-7 text-slate-300 sm:text-base light:text-slate-600">{item.description}</p>

        <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300 light:text-slate-600">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.7)]" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((tag) => <Chip key={tag}>{tag}</Chip>)}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
          <MagneticButton
            href={codeHref}
            aria-label={item.github ? `Open code repository for ${item.title}` : `Email Durga to request code for ${item.title}`}
            target={item.github?.startsWith('http') ? '_blank' : undefined}
            rel={item.github?.startsWith('http') ? 'noreferrer' : undefined}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 light:border-slate-200 light:bg-white light:text-slate-900 light:hover:bg-slate-50"
          >
            <Code2 size={16} /> {item.github ? 'View Code' : 'Request Code'}
          </MagneticButton>
          <MagneticButton
            href={detailHref}
            aria-label={item.demo ? `Open project details for ${item.title}` : `Email Durga to discuss ${item.title}`}
            target={item.demo?.startsWith('http') ? '_blank' : undefined}
            rel={item.demo?.startsWith('http') ? 'noreferrer' : undefined}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 light:bg-slate-950 light:text-white light:hover:bg-slate-800"
          >
            <ExternalLink size={16} /> {item.demo ? 'View Details' : 'Discuss Project'}
          </MagneticButton>
        </div>
      </div>
    </motion.article>
  )
}
