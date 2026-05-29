import { motion } from 'framer-motion'
import { BookOpenCheck, ChartSpline, Code2, DatabaseZap, Leaf, Sparkles } from 'lucide-react'
import Chip from './Chip'

const icons = [BookOpenCheck, ChartSpline, DatabaseZap, Leaf, Code2]

function TimelineCard({ item, index }) {
  const Icon = icons[index] || Sparkles
  const alignLeft = index % 2 === 0

  return (
    <motion.article
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className={`relative md:w-[calc(50%-2.25rem)] ${alignLeft ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'}`}
    >
      <span
        className={`absolute top-10 hidden h-px w-9 bg-gradient-to-r from-sky-300/60 to-transparent md:block ${
          alignLeft ? '-right-9' : '-left-9 rotate-180'
        }`}
        aria-hidden="true"
      />

      <div className="group glass card-shine relative overflow-hidden rounded-[1.75rem] p-6 transition duration-300 hover:border-sky-300/25 hover:shadow-[0_24px_80px_rgba(14,165,233,0.14)]">
        <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-sky-400/10 blur-3xl transition duration-500 group-hover:bg-violet-400/16" />
        <div className="absolute -bottom-16 left-8 h-28 w-28 rounded-full bg-violet-400/10 blur-3xl" />

        <div className="relative flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-200 shadow-[0_0_30px_rgba(56,189,248,0.12)]">
            <Icon size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300/85">{item.org}</p>
            <h3 className="mt-2 text-xl font-semibold leading-snug text-white">{item.role}</h3>
          </div>
        </div>

        <p className="relative mt-5 leading-7 text-slate-300">{item.summary}</p>

        <ul className="relative mt-5 space-y-3 text-sm leading-6 text-slate-300">
          {item.highlights.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.9)]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="relative mt-6 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function ExperienceTimeline({ items }) {
  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="pointer-events-none absolute left-6 top-0 h-full w-px bg-gradient-to-b from-transparent via-sky-300/35 to-transparent md:left-1/2" aria-hidden="true" />

      <div className="space-y-7 md:space-y-10">
        {items.map((item, index) => {
          const Icon = icons[index] || Sparkles
          return (
            <div key={`${item.role}-${item.org}`} className="relative pl-14 md:pl-0">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="absolute left-3 top-8 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-sky-300/35 bg-[#07101f] shadow-[0_0_32px_rgba(56,189,248,0.35)] md:left-1/2 md:-ml-3.5"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-sky-300" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                className="absolute left-[0.3rem] top-7 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.045] text-slate-300 backdrop-blur md:flex md:left-1/2 md:ml-8"
              >
                <Icon size={18} />
              </motion.div>

              <TimelineCard item={item} index={index} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
