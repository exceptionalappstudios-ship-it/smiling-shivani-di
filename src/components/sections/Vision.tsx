import { images } from '@/content/site'
import { Parallax } from './Parallax'
import { Container } from './Section'

export function Vision() {
  return (
    <section aria-labelledby="vision-title" className="bg-plum-ink py-20 text-white md:py-24">
      <h2 id="vision-title" className="sr-only">
        Vision and mission
      </h2>
      <Container className="grid items-center gap-12 md:grid-cols-[4fr_8fr] md:gap-20">
        <Parallax distance={60}>
          <figure className="mx-auto w-full max-w-xs">
            <img
              src={images.withGurudev}
              alt="Shivani Patel smiling beside Gurudev Sri Sri Ravi Shankar"
              width={640}
              height={640}
              loading="lazy"
              className="aspect-square w-full rounded-full object-cover ring-8 ring-white/10"
            />
            <figcaption className="mt-4 text-center text-sm text-white/70">
              With Gurudev Sri Sri Ravi Shankar
            </figcaption>
          </figure>
        </Parallax>
        <div className="grid gap-10">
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
        </div>
      </Container>
    </section>
  )
}
