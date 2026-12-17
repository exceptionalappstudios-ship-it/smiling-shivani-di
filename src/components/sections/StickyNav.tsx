import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/content/site'
import { cn } from '@/lib/utils'

// Lavender navigation bar. Hides while the visitor moves down the page (reading) and comes back on
// any scroll up; always shown at the top of the page and while its menu is open. Highlights the
// section on screen.
export function StickyNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 120)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter((s): s is Element => !!s)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={hidden && !open ? { y: -110, opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 34 }}
      className="fixed inset-x-0 top-3 z-50 px-3 md:top-4"
    >
      <div
        className={cn(
          'leaf-md mx-auto flex max-w-5xl items-center justify-between gap-4 bg-accent/95 py-2 pr-2 pl-5 text-accent-foreground ring-1 ring-white/15 backdrop-blur-md transition-shadow duration-500',
          scrolled && 'shadow-[0_12px_40px_-12px_rgba(62,46,88,0.55)]',
        )}
      >
        <a href="#top" className="font-heading text-lg whitespace-nowrap">
          Shivani Patel
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? 'true' : undefined}
                  className={cn(
                    'leaf-xs relative px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-white/15',
                    active === l.href && 'bg-white/20',
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1.5">
          <a
            href="#contact"
            className="leaf-sm bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-plum-ink shadow-sm transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            Book a free session
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="sticky-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-white/15 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="sticky-menu"
            aria-label="Sections"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="leaf mx-auto mt-2 max-w-5xl bg-card p-3 shadow-xl ring-1 ring-border lg:hidden"
          >
            <ul className="grid gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'leaf-sm block px-4 py-3 font-semibold hover:bg-secondary',
                      active === l.href && 'bg-secondary text-primary',
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
