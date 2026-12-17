import { images } from '@/content/site'
import { Parallax } from './Parallax'
import { Container } from './Section'

const credentials = [
  'Art of Living faculty since 2012',
  'Corporate trainer, Excellence at Workplace (MSME)',
  'Architect by qualification',
]

export function About() {
  return (
    <section id="about" className="scroll-mt-6 py-24 md:py-32">
      <Container className="grid items-center gap-12 md:grid-cols-[5fr_7fr] md:gap-20">
        <Parallax distance={80}>
          <img
            src={images.about}
            alt="Shivani Patel smiling, seated on a sofa under a neon sign that reads shine on"
            width={750}
            height={1000}
            loading="lazy"
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t-full rounded-b-[2.5rem] object-cover"
          />
        </Parallax>
        <div className="max-w-xl">
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-[2.75rem]">
            An architect who found her calling in teaching people to breathe, smile and grow
          </h2>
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
          <ul className="mt-8 flex flex-wrap gap-2">
            {credentials.map((c) => (
              <li key={c} className="rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
