import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

// Text that fills in from pale to full colour, word by word, as it scrolls through the screen.
function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}
    </motion.span>
  )
}

export function ScrollWords({ text, as: Tag = 'p', className }: { text: string; as?: 'p' | 'h2'; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const words = text.split(' ')
  const MotionTag = Tag === 'h2' ? motion.h2 : motion.p
  if (still) return <Tag className={className}>{text}</Tag>
  return (
    <MotionTag ref={ref as never} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </MotionTag>
  )
}
