import { ParallaxScrollSecond } from '@/components/ui/parallax-scroll'
import { moments } from '@/content/site'
import { Container, SectionHead } from './Section'

export function Moments() {
  return (
    <section id="moments" className="scroll-mt-6 pb-8 md:pb-12">
      <Container>
        <SectionHead title="Moments from the programs" />
      </Container>
      <ParallaxScrollSecond
        images={moments}
        imageClassName="object-center"
        strength={{ y: 160, x: 80, rotate: 6 }}
        className="-mt-28"
      />
    </section>
  )
}
