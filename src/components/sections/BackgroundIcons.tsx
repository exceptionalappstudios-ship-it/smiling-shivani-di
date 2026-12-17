import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Cloud, Feather, Flower, Flower2, Heart, Leaf, Moon, Smile, Sparkles, Sprout, Star, Sun, Wind } from 'lucide-react'
import { cn } from '@/lib/utils'

// Soft, colourful icons on a layer behind the whole page. Each drifts at its own speed as the
// page scrolls, which gives the site its parallax depth. Decorative only (aria-hidden).
const colors = {
  marigold: '#E9A23B',
  rose: '#E07A9B',
  lavender: '#9B7BC4',
  plum: '#6B5491',
  sage: '#6FA98A',
  sky: '#6FA3D2',
} as const

type Item = {
  icon: LucideIcon
  top: number // % of page height
  left: number // % of page width
  size: number
  color: keyof typeof colors
  speed: number // fraction of scroll distance; negative moves up faster than the page
  rotate: number
  mobile?: boolean // also shown on small screens
}

const items: Item[] = [
  { icon: Sun, top: 1.5, left: 6, size: 56, color: 'marigold', speed: 0.25, rotate: 0, mobile: true },
  { icon: Sparkles, top: 3.5, left: 20, size: 28, color: 'lavender', speed: -0.15, rotate: 10 },
  { icon: Flower2, top: 8.5, left: 97, size: 48, color: 'rose', speed: 0.3, rotate: -15, mobile: true },
  { icon: Leaf, top: 10, left: 12, size: 34, color: 'sage', speed: -0.1, rotate: 35 },
  { icon: Heart, top: 13, left: 3, size: 30, color: 'rose', speed: 0.18, rotate: -12 },
  { icon: Wind, top: 16, left: 94, size: 40, color: 'sky', speed: -0.2, rotate: 0, mobile: true },
  { icon: Smile, top: 20, left: 97, size: 34, color: 'marigold', speed: 0.22, rotate: 8 },
  { icon: Star, top: 24, left: 8, size: 26, color: 'lavender', speed: -0.25, rotate: 15, mobile: true },
  { icon: Flower, top: 28, left: 92, size: 44, color: 'marigold', speed: 0.15, rotate: 20 },
  { icon: Feather, top: 33, left: 4, size: 38, color: 'plum', speed: 0.28, rotate: -30 },
  { icon: Sprout, top: 37, left: 95, size: 34, color: 'sage', speed: -0.12, rotate: 0, mobile: true },
  { icon: Sparkles, top: 42, left: 2, size: 30, color: 'rose', speed: 0.2, rotate: -8 },
  { icon: Sun, top: 46, left: 91, size: 42, color: 'marigold', speed: -0.22, rotate: 0 },
  { icon: Heart, top: 51, left: 6, size: 36, color: 'lavender', speed: 0.26, rotate: 10, mobile: true },
  { icon: Cloud, top: 55, left: 88, size: 46, color: 'sky', speed: 0.12, rotate: 0 },
  { icon: Flower2, top: 60, left: 3, size: 40, color: 'marigold', speed: -0.18, rotate: 25 },
  { icon: Leaf, top: 64, left: 94, size: 32, color: 'sage', speed: 0.3, rotate: -40, mobile: true },
  { icon: Star, top: 69, left: 96, size: 24, color: 'marigold', speed: -0.1, rotate: 0 },
  { icon: Smile, top: 73, left: 5, size: 40, color: 'rose', speed: 0.22, rotate: -10 },
  { icon: Moon, top: 78, left: 92, size: 36, color: 'plum', speed: -0.2, rotate: -20, mobile: true },
  { icon: Wind, top: 83, left: 4, size: 36, color: 'sky', speed: 0.16, rotate: 0 },
  { icon: Flower, top: 88, left: 93, size: 42, color: 'rose', speed: 0.24, rotate: 12 },
  { icon: Sparkles, top: 93, left: 10, size: 30, color: 'marigold', speed: -0.14, rotate: -6, mobile: true },
  { icon: Heart, top: 97, left: 85, size: 28, color: 'lavender', speed: 0.12, rotate: 8 },
]

function FloatingIcon({ item, still }: { item: Item; still: boolean }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, (v) => (still ? 0 : -v * item.speed * 0.6))
  const rotate = useTransform(scrollY, (v) => item.rotate + (still ? 0 : v * item.speed * 0.04))
  const Icon = item.icon
  return (
    <motion.span
      style={{
        top: `${item.top}%`,
        left: `${item.left}%`,
        y,
        rotate,
        color: colors[item.color],
        backgroundColor: `${colors[item.color]}26`,
        padding: Math.round(item.size * 0.35),
      }}
      className={cn('absolute -translate-x-1/2 rounded-full opacity-85', !item.mobile && 'hidden md:block')}
    >
      <Icon width={item.size * 1.15} height={item.size * 1.15} strokeWidth={1.8} />
    </motion.span>
  )
}

export function BackgroundIcons() {
  const still = !!useReducedMotion()
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {items.map((item, i) => (
        <FloatingIcon key={i} item={item} still={still} />
      ))}
    </div>
  )
}
