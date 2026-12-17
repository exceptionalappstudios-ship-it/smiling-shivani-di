import { programGroups } from '@/content/site'
import { Container, SectionHead } from './Section'

export function Programs({ onAsk }: { onAsk: (program: string) => void }) {
  return (
    <section id="programs" className="scroll-mt-6 bg-card/60 py-24 md:py-32">
      <Container>
        <SectionHead title="Programs for every age">
          Tap a program to ask about it, or book the free session and Shivani will help you choose.
        </SectionHead>

        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {programGroups.map((group) => (
            <li
              key={group.audience}
              className="group/card flex flex-col overflow-hidden rounded-3xl bg-background ring-1 ring-border"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={group.image}
                  alt={group.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
                  style={group.imagePosition ? { objectPosition: group.imagePosition } : undefined}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-ink/85 via-plum-ink/20 to-transparent" />
                <h3 className="absolute inset-x-5 bottom-4 text-2xl font-medium leading-tight text-white">
                  {group.audience}
                </h3>
              </div>

              <div className="flex flex-1 flex-col gap-5 p-5">
                <p className="text-muted-foreground">{group.line}</p>
                <ul className="mt-auto flex flex-wrap gap-2" aria-label={`Programs for ${group.audience.toLowerCase()}`}>
                  {group.programs.map((name) => (
                    <li key={name}>
                      <a
                        href="#contact"
                        onClick={() => onAsk(name)}
                        aria-label={`Ask about ${name}`}
                        className="inline-flex items-center rounded-full bg-secondary px-3.5 py-2 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
