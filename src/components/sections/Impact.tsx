import { impact } from '@/content/site'
import { Container } from './Section'

export function Impact() {
  return (
    <section aria-label="Impact since 2012" className="bg-muted/70 py-10">
      <Container>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
          {impact.map((item) => (
            <li key={item.label} className="flex flex-col gap-1">
              <span className="font-heading text-4xl font-medium text-primary md:text-5xl">{item.value}</span>
              <span className="text-sm text-muted-foreground md:text-base">{item.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
