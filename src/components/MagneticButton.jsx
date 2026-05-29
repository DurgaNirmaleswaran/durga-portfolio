import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export default function MagneticButton({ as: Tag = 'a', className = '', children, ...props }) {
  const shouldReduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.45 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.45 })

  function move(e) {
    if (shouldReduce || window.innerWidth < 768) return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.18)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.18)
  }

  function leave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave} className="inline-flex">
      <Tag className={className} {...props}>
        {children}
      </Tag>
    </motion.div>
  )
}
