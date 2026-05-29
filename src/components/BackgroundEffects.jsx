import { motion, useReducedMotion } from 'framer-motion'

const nodes = [
  [9, 20], [21, 35], [34, 18], [48, 31], [63, 15], [78, 28], [88, 12],
  [15, 72], [31, 82], [47, 68], [62, 76], [80, 64], [92, 80],
]

export default function BackgroundEffects() {
  const reduce = useReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(56,189,248,0.18),transparent_34rem),radial-gradient(circle_at_78%_20%,rgba(168,85,247,0.16),transparent_34rem),radial-gradient(circle_at_50%_88%,rgba(14,165,233,0.10),transparent_34rem)]"
        animate={reduce ? undefined : { backgroundPosition: ['0% 0%', '100% 60%', '0% 0%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)] light:bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)]" />
      <svg className="absolute inset-0 h-full w-full opacity-45" preserveAspectRatio="none" viewBox="0 0 100 100">
        <motion.path
          d="M9 20 C22 34, 33 18, 48 31 S72 10, 88 12"
          stroke="url(#meshA)"
          strokeWidth="0.18"
          fill="none"
          strokeDasharray="1.6 2.4"
          animate={reduce ? undefined : { pathLength: [0.35, 1, 0.35], opacity: [0.18, 0.58, 0.18] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M15 72 C31 82, 47 68, 62 76 S79 61, 92 80"
          stroke="url(#meshB)"
          strokeWidth="0.18"
          fill="none"
          strokeDasharray="1.8 2.6"
          animate={reduce ? undefined : { pathLength: [0.5, 1, 0.5], opacity: [0.14, 0.46, 0.14] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        />
        {nodes.map(([cx, cy], i) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="0.38"
            fill={i % 2 ? '#c4b5fd' : '#7dd3fc'}
            animate={reduce ? undefined : { opacity: [0.25, 0.75, 0.25], scale: [1, 1.35, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
        <defs>
          <linearGradient id="meshA" x1="9" y1="20" x2="88" y2="12">
            <stop stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="0.5" stopColor="#7dd3fc" />
            <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="meshB" x1="15" y1="72" x2="92" y2="80">
            <stop stopColor="#a78bfa" stopOpacity="0" />
            <stop offset="0.5" stopColor="#c084fc" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.34)_72%,rgba(2,6,23,0.70)_100%)] light:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.10)_72%,rgba(255,255,255,0.40)_100%)]" />
    </div>
  )
}
