import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems } from '../data/portfolio'
import MagneticButton from './MagneticButton'

export default function Navbar({ theme, onThemeToggle }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050816]/68 shadow-[0_18px_60px_rgba(2,6,23,0.18)] backdrop-blur-2xl transition-colors duration-300 light:bg-white/72 light:border-slate-200/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-violet-500 text-sm font-bold text-white shadow-lg shadow-sky-950/40 transition group-hover:scale-105">
            DN
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:block light:text-slate-950">Durga Nirmaleswaran</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="relative rounded-sm text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 text-slate-300 transition after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-sky-300 after:transition-all hover:text-white hover:after:w-full light:text-slate-600 light:hover:text-slate-950">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label="Toggle color theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-100 transition hover:border-sky-300/30 hover:bg-sky-300/10 light:border-slate-200 light:bg-white light:text-slate-800"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <MagneticButton
            href="#contact"
            className="rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-sm font-semibold text-sky-100 transition hover:bg-sky-300/20 light:border-sky-500/25 light:bg-sky-50 light:text-sky-700"
          >
            Let’s connect
          </MagneticButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label="Toggle color theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white light:border-slate-200 light:bg-white light:text-slate-800"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white light:border-slate-200 light:bg-white light:text-slate-900" onClick={() => setOpen((v) => !v)} aria-label="Toggle navigation menu" aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            id="mobile-navigation" className="fixed inset-x-0 top-[73px] z-40 h-[calc(100vh-73px)] bg-slate-950/78 px-5 py-5 backdrop-blur-xl lg:hidden light:bg-white/80"
          >
            <motion.div
              initial={{ y: -12, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -10, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="mx-auto max-w-md rounded-[1.75rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_24px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl light:border-slate-200 light:bg-white/90"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.035 }}
                    className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 light:text-slate-800 light:hover:bg-slate-100"
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 light:bg-slate-950 light:text-white"
              >
                Contact me
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
