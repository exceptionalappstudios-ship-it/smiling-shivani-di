import { CountUp } from '@/components/motion/CountUp'
import { StaggerItem, StaggerList } from '@/components/motion/Reveal'
import { impact } from '@/content/site'
import { cn } from '@/lib/utils'
import { Container } from './Section'

// One soft tint per tile, from the same palette as the background icons.
const tints = [
  'bg-secondary text-[#5A3F8C]',
  'bg-butter text-[#7A4A06]',
  'bg-pink text-[#93305A]',
  'bg-mint text-[#2A6446]',
]

export function Impact() {
  return (
    <section aria-label="Impact since 2012" className="py-8 md:py-12">
      <Container>
        <StaggerList className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
          {impact.map((item, i) => (
            <StaggerItem
              key={item.label}
              className={cn(
                'leaf flex flex-col items-center gap-1 px-5 py-6 text-center transition-transform duration-300 hover:-translate-y-1 md:px-7 md:py-8',
                tints[i % tints.length],
              )}
            >
              <CountUp value={item.value} className="font-heading text-4xl font-medium md:text-5xl" />
              <span className="text-sm text-foreground/75 md:text-base">{item.label}</span>
            </StaggerItem>
          ))}
        </StaggerList>
      </Container>
    </section>
  )
}
