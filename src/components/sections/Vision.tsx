import { Container } from './Section'

export function Vision() {
  return (
    <section aria-labelledby="vision-title" className="bg-plum-ink py-20 text-white md:py-24">
      <h2 id="vision-title" className="sr-only">
        Vision and mission
      </h2>
      <Container className="grid gap-12 md:grid-cols-2 md:gap-20">
        <div>
          <h3 className="text-lg font-medium text-circle">Vision</h3>
          <p className="mt-3 font-heading text-2xl leading-snug md:text-3xl">
            A stress-free, smiling world, as envisioned by Gurudev Sri Sri Ravi Shankar.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-medium text-circle">Mission</h3>
          <p className="mt-3 font-heading text-2xl leading-snug md:text-3xl">
            To reach every individual, and help them put this practical knowledge to work in daily life.
          </p>
        </div>
      </Container>
    </section>
  )
}
