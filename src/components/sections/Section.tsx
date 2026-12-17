import type React from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[86rem] px-8 md:px-12', className)}>{children}</div>
}

export function SectionHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-14">
      <h2 className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</p>}
    </Reveal>
  )
}
