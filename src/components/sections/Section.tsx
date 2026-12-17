import type React from 'react'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[86rem] px-8 md:px-12', className)}>{children}</div>
}

export function SectionHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-[2.75rem]">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</p>}
    </div>
  )
}
