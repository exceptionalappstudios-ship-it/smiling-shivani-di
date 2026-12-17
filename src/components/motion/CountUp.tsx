import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Counts from 0 to the number in `value` (e.g. "5,000+") when it first comes into view.
export function CountUp({ value, className }: { value: string; className?: string }) {
  const target = Number(value.replace(/[^\d]/g, ''))
  const suffix = value.replace(/[\d,]/g, '')
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const still = useReducedMotion()
  const [n, setN] = useState(still ? target : 0)

  useEffect(() => {
    if (!inView || still) return
    const controls = animate(0, target, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => controls.stop()
  }, [inView, still, target])

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {n.toLocaleString('en-IN')}
        {suffix}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
