import type { ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

// Fades and lifts content in once, the first time it scrolls into view.
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const still = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

// A list whose items reveal one after another.
const list: Variants = { show: { transition: { staggerChildren: 0.08 } } }
const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export function StaggerList({ children, className }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion()
  return (
    <motion.ul
      className={className}
      variants={list}
      initial={still ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.ul>
  )
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li className={className} variants={item}>
      {children}
    </motion.li>
  )
}
