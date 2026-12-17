import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  Cloud,
  Feather,
  Flower,
  Flower2,
  Heart,
  Leaf,
  Moon,
  Smile,
  Sparkles,
  Sprout,
  Star,
  Sun,
  Wind,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Soft, colourful icons on a layer behind the page. They live only in the side margins (never behind
// content) and drift up or down at their own speed as the page scrolls, which gives the site depth.
// Decorative only (aria-hidden); still when the visitor prefers reduced motion.
const colors = {
  marigold: '#E39A2F',
  rose: '#DB6F92',
  lavender: '#8F6FBD',
  sage: '#5E9E7D',
  sky: '#5E97C9',
} as const

type Item = {
  icon: LucideIcon
  top: number // % of page height
  side: 'left' | 'right'
  color: keyof typeof colors
  speed: number // share of the scroll distance; + drifts up faster than the page, - lags behind
  rotate: number
  big?: boolean
}

const items: Item[] = [
  { icon: Sun, top: 2, side: 'left', color: 'marigold', speed: 0.2, rotate: 0, big: true },
  { icon: Flower2, top: 6, side: 'right', color: 'rose', speed: 0.25, rotate: -15, big: true },
  { icon: Sparkles, top: 10, side: 'left', color: 'lavender', speed: -0.1, rotate: 10 },
  { icon: Wind, top: 15, side: 'right', color: 'sky', speed: -0.15, rotate: 0 },
  { icon: Heart, top: 19, side: 'left', color: 'rose', speed: 0.15, rotate: -12, big: true },
  { icon: Smile, top: 24, side: 'right', color: 'marigold', speed: 0.2, rotate: 8, big: true },
  { icon: Leaf, top: 29, side: 'left', color: 'sage', speed: -0.12, rotate: 35 },
  { icon: Star, top: 33, side: 'right', color: 'lavender', speed: 0.1, rotate: 15 },
  { icon: Flower, top: 38, side: 'left', color: 'marigold', speed: 0.22, rotate: 20, big: true },
  { icon: Feather, top: 43, side: 'right', color: 'lavender', speed: -0.15, rotate: -30 },
  { icon: Sprout, top: 48, side: 'left', color: 'sage', speed: 0.12, rotate: 0 },
  { icon: Sun, top: 53, side: 'right', color: 'marigold', speed: 0.2, rotate: 0, big: true },
  { icon: Sparkles, top: 58, side: 'left', color: 'rose', speed: -0.1, rotate: -8 },
  { icon: Cloud, top: 63, side: 'right', color: 'sky', speed: 0.15, rotate: 0 },
  { icon: Heart, top: 68, side: 'left', color: 'lavender', speed: 0.18, rotate: 10, big: true },
  { icon: Leaf, top: 73, side: 'right', color: 'sage', speed: -0.12, rotate: -40 },
  { icon: Smile, top: 78, side: 'left', color: 'rose', speed: 0.15, rotate: -10 },
  { icon: Flower2, top: 83, side: 'right', color: 'marigold', speed: 0.2, rotate: 25, big: true },
  { icon: Moon, top: 88, side: 'left', color: 'lavender', speed: -0.1, rotate: -20 },
  { icon: Star, top: 93, side: 'right', color: 'marigold', speed: 0.12, rotate: 0 },
]

// Centre of the side margin: the page content starts 32px in on phones, 48px from md up,
// and is capped at 86rem wide on large screens.
const gutterCentre = 'calc(max(var(--gutter), (100% - 86rem) / 2 + var(--gutter)) / 2)'

function FloatingIcon({ item, still }: { item: Item; still: boolean }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, (v) => (still ? 0 : -v * item.speed * 0.5))
  const rotate = useTransform(scrollY, (v) => item.rotate + (still ? 0 : v * item.speed * 0.03))
  const Icon = item.icon
  const color = colors[item.color]
  return (
    <motion.span
      style={{
        top: `${item.top}%`,
        [item.side]: gutterCentre,
        y,
        color,
        backgroundColor: `${color}1f`,
      }}
      className={cn(
        'absolute rounded-full p-1 opacity-80 md:p-1.5',
        item.side === 'left' ? '-translate-x-1/2' : 'translate-x-1/2',
      )}
    >
      <motion.span style={{ rotate }} className="block">
        <Icon className={item.big ? 'size-5 md:size-7' : 'size-4 md:size-5'} strokeWidth={1.8} />
      </motion.span>
    </motion.span>
  )
}

export function BackgroundIcons() {
  const still = !!useReducedMotion()
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [--gutter:32px] md:[--gutter:48px]"
    >
      {items.map((item, i) => (
        <FloatingIcon key={i} item={item} still={still} />
      ))}
    </div>
  )
}
