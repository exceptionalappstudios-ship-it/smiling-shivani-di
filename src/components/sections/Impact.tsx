import { CountUp } from '@/components/motion/CountUp'
import { StaggerItem, StaggerList } from '@/components/motion/Reveal'
import { impact } from '@/content/site'
import { Container } from './Section'

export function Impact() {
  return (
    <section aria-label="Impact since 2012" className="py-6 md:py-10">
      <Container>
        <StaggerList className="grid grid-cols-2 gap-3 rounded-[2rem] bg-card/80 p-3 ring-1 ring-border backdrop-blur-sm md:grid-cols-4 md:gap-4 md:p-4">
          {impact.map((item) => (
            <StaggerItem
              key={item.label}
              className="flex flex-col gap-1 rounded-3xl bg-background px-5 py-6 transition-transform duration-300 hover:-translate-y-1 md:px-7 md:py-8"
            >
              <CountUp value={item.value} className="font-heading text-4xl font-medium text-primary md:text-5xl" />
              <span className="text-sm text-muted-foreground md:text-base">{item.label}</span>
            </StaggerItem>
          ))}
        </StaggerList>
      </Container>
    </section>
  )
}
