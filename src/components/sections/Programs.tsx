import { programGroups } from '@/content/site'
import { Container, SectionHead } from './Section'

export function Programs({ onAsk }: { onAsk: (program: string) => void }) {
  return (
    <section id="programs" className="scroll-mt-6 bg-card py-24 md:py-32">
      <Container>
        <SectionHead title="Programs for every age">
          Not sure which program fits you? Book the free introductory session and Shivani will help you choose.
        </SectionHead>
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {programGroups.map((group) => (
            <article key={group.audience}>
              <h3 className="text-2xl font-medium">{group.audience}</h3>
              <ul className="mt-4">
                {group.programs.map((p) => (
                  <li
                    key={p.name}
                    className="flex flex-col gap-1 border-t border-border py-4 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <div className="flex-1">
                      <p className="font-heading text-lg">{p.name}</p>
                      <p className="text-muted-foreground">{p.note}</p>
                    </div>
                    <a
                      href="#contact"
                      onClick={() => onAsk(p.name)}
                      className="shrink-0 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      Ask about this<span className="sr-only">: {p.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
