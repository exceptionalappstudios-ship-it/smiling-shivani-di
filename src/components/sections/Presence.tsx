import { presence } from '@/content/site'
import { Container, SectionHead } from './Section'

export function Presence() {
  return (
    <section id="presence" className="scroll-mt-6 py-24 md:py-32">
      <Container>
        <SectionHead title="Where Shivani has taught">
          Seminars, workshops and programs at more than 20 schools, universities, companies and public institutions,
          in India and abroad.
        </SectionHead>
        <div className="grid gap-12 md:grid-cols-3">
          {presence.map((g) => (
            <div key={g.group}>
              <h3 className="text-sm font-semibold text-primary">{g.group}</h3>
              <ul className="mt-4 space-y-3">
                {g.names.map((n) => (
                  <li key={n} className="font-heading text-xl">
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
