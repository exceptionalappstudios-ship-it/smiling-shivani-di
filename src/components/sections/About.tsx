import { Reveal } from '@/components/motion/Reveal'
import { images } from '@/content/site'
import { Parallax } from './Parallax'
import { Container, SmileMark } from './Section'

const credentials = [
  'Art of Living faculty since 2012',
  'Corporate trainer, Excellence at Workplace (MSME)',
  'Architect by qualification',
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-32">
      <Container className="flex flex-col items-center gap-14 text-center md:gap-16">
        <Parallax distance={80} className="relative mx-auto w-full max-w-sm">
          <img
            src={images.about}
            alt="Shivani Patel smiling, seated on a sofa under a neon sign that reads shine on"
            width={750}
            height={1000}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-t-full rounded-b-[2.5rem] object-cover shadow-[0_30px_60px_-30px_rgba(62,46,88,0.5)]"
          />
          <div className="leaf-sm animate-float absolute -bottom-5 -left-3 bg-card px-5 py-3 shadow-lg ring-1 ring-border md:-left-8">
            <p className="font-heading text-3xl leading-none text-primary">2012</p>
            <p className="mt-1 text-xs font-semibold text-muted-foreground">Teaching since</p>
          </div>
        </Parallax>
        <Reveal className="max-w-2xl">
          <h2 className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]">
            An architect who found her calling in teaching people to breathe, smile and grow
          </h2>
          <SmileMark className="mx-auto mt-3" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
            <p>
              Shivani is an architect by qualification. She became Art of Living faculty at a young age and has spent
              more than a decade teaching self-development and mental wellbeing, especially to young people.
            </p>
            <p>
              Today she leads programs for every age, from children's yoga to stress-free exam workshops. She is also a
              trainer for Art of Living's corporate programs for MSME companies. People who hear her speak remember a
              clear, confident orator, and a smile that spreads through the whole room.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {credentials.map((c) => (
              <li key={c} className="leaf-xs bg-secondary px-4 py-2 text-sm text-secondary-foreground">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
