import { motion } from 'framer-motion'

export default function Chip({ children }) {
  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-200 shadow-[0_0_0_rgba(56,189,248,0)] transition duration-300 hover:border-sky-300/30 hover:bg-sky-300/10 hover:shadow-[0_0_22px_rgba(56,189,248,0.12)]"
    >
      {children}
    </motion.span>
  )
}
