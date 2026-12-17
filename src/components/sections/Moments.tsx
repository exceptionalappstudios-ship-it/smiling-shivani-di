import { TiltedGridHero } from '@/components/ui/tilted-grid-hero'
import { moments } from '@/content/site'
import { Container, SectionHead } from './Section'

// Gallery: one row of Shivani's program photos streams around a gentle curve (21st.dev Tilted
// Grid Hero). The moving band is decorative, so the photos are also listed for screen readers.
export function Moments() {
  return (
    <section id="moments" className="scroll-mt-20 pt-20 pb-10 md:pt-32 md:pb-16">
      <Container>
        <SectionHead title="Moments from the programs" />
      </Container>
      <ul className="sr-only">
        {moments.map((m) => (
          <li key={m.src}>
            {m.caption}: {m.alt}
          </li>
        ))}
      </ul>
      <TiltedGridHero
        images={moments.map((m) => ({ src: m.src, alt: m.alt }))}
        aspectRatio={4 / 3}
        tileHeight={46}
        gap={8}
        axis={50}
        curve={70}
        fade={10}
        speed={3.5}
        className="-mt-4 h-[360px] w-full sm:h-[440px] md:-mt-8 md:h-[560px]"
      />
    </section>
  )
}
