import { StaggerItem, StaggerList } from '@/components/motion/Reveal'
import { programGroups } from '@/content/site'
import { Container, SectionHead } from './Section'

const accents = ['#8F6FBD', '#E39A2F', '#DB6F92', '#5E9E7D']
const chipTints = ['bg-secondary', 'bg-peach', 'bg-pink', 'bg-mint']

export function Programs({ onAsk }: { onAsk: (program: string) => void }) {
  return (
    <section id="programs" className="scroll-mt-20 bg-butter/45 py-20 md:py-32">
      <Container>
        <SectionHead title="Programs for every age">
          Tap a program to ask about it, or book the free session and Shivani will help you choose.
        </SectionHead>

        {/* Swipeable row on phones, grid from sm up */}
        <StaggerList className="no-scrollbar -mx-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-8 pb-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
          {programGroups.map((group, i) => (
            <StaggerItem key={group.audience} className="w-[84%] shrink-0 snap-center sm:w-auto">
              <article
                style={{ borderBottomColor: accents[i % accents.length] }}
                className="leaf group/card flex h-full flex-col overflow-hidden border-b-4 bg-background ring-1 ring-border transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(62,46,88,0.45)]"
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
                  <h3 className="absolute inset-x-5 bottom-4 text-center text-2xl leading-tight font-medium text-white">
                    {group.audience}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col gap-5 p-5 text-center">
                  <p className="text-muted-foreground">{group.line}</p>
                  <ul
                    className="mt-auto flex flex-wrap justify-center gap-2"
                    aria-label={`Programs for ${group.audience.toLowerCase()}`}
                  >
                    {group.programs.map((name) => (
                      <li key={name}>
                        <a
                          href="#contact"
                          onClick={() => onAsk(name)}
                          aria-label={`Ask about ${name}`}
                          className={`leaf-xs inline-flex items-center ${chipTints[i % chipTints.length]} px-3.5 py-2 text-sm font-semibold text-secondary-foreground transition hover:bg-primary hover:text-primary-foreground active:scale-95`}
                        >
                          {name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerList>
        <p className="text-center text-sm text-muted-foreground sm:hidden">Swipe to see all four</p>
      </Container>
    </section>
  )
}
