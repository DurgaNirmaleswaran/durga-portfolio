import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, description, headingId }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55 }}
      className="mx-auto mb-10 max-w-3xl text-center md:mb-12"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/90 light:text-sky-700">{eyebrow}</p>
      <h2 id={headingId} className="text-3xl font-semibold tracking-tight text-white md:text-5xl light:text-slate-950">{title}</h2>
      {description && <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg light:text-slate-600">{description}</p>}
    </motion.div>
  )
}
