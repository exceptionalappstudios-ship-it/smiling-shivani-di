import { moments } from '@/content/site'
import { cn } from '@/lib/utils'
import { Container, SectionHead } from './Section'

const spanClass = {
  wide: 'md:col-span-2',
  tall: 'md:row-span-2',
  normal: '',
} as const

export function Moments() {
  return (
    <section id="moments" className="scroll-mt-6 pb-24 md:pb-32">
      <Container>
        <SectionHead title="Moments from the programs" />
        <ul className="grid auto-rows-[220px] gap-4 md:grid-cols-3 md:auto-rows-[240px]">
          {moments.map((m) => (
            <li key={m.src} className={cn('group relative overflow-hidden rounded-2xl', spanClass[m.span])}>
              <figure className="h-full">
                <img
                  src={m.src}
                  alt={m.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  style={'position' in m ? { objectPosition: m.position } : undefined}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
                  {m.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
