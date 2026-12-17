import type React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[86rem] px-8 md:px-12', className)}>{children}</div>
}

// A small hand-drawn smile under section titles: the site's signature mark.
export function SmileMark({ className }: { className?: string }) {
  const still = useReducedMotion()
  return (
    <svg viewBox="0 0 120 22" aria-hidden="true" className={cn('h-4 w-24 overflow-visible text-[#E39A2F]', className)}>
      <motion.path
        d="M3 6 C 30 22, 88 22, 117 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={still ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

export function SectionHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <h2 className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]">{title}</h2>
      <SmileMark className="mx-auto mt-3" />
      {children && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</p>}
    </Reveal>
  )
}
