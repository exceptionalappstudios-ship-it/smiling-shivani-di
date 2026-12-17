import { ParallaxScrollSecond } from '@/components/ui/parallax-scroll'
import { moments } from '@/content/site'
import { Container, SectionHead } from './Section'

export function Moments() {
  return (
    <section id="moments" className="scroll-mt-20 pb-8 md:pb-12">
      <Container>
        <SectionHead title="Moments from the programs" />
      </Container>

      {/* Phones: a swipeable strip */}
      <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-8 pb-10 md:hidden">
        {moments.map((m) => (
          <li key={m.src} className="relative w-[78%] shrink-0 snap-center overflow-hidden rounded-3xl">
            <img
              src={m.src}
              alt={m.alt}
              loading="lazy"
              className="h-80 w-full object-cover"
              style={'position' in m && m.position ? { objectPosition: m.position } : undefined}
            />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pt-10 pb-3 text-sm font-semibold text-white">
              {m.caption}
            </p>
          </li>
        ))}
      </ul>

      {/* Larger screens: the parallax grid */}
      <div className="hidden md:block">
        <ParallaxScrollSecond
          images={moments}
          imageClassName="object-center"
          strength={{ y: 160, x: 80, rotate: 6 }}
          className="-mt-28"
        />
      </div>
    </section>
  )
}
