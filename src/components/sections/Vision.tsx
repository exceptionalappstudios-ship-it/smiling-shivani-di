import { Reveal } from '@/components/motion/Reveal'
import { images } from '@/content/site'
import { Parallax } from './Parallax'
import { Container } from './Section'

export function Vision() {
  return (
    <section aria-labelledby="vision-title" className="relative overflow-hidden bg-plum-ink py-20 text-white md:py-28">
      <div
        aria-hidden="true"
        className="animate-breathe absolute -top-40 -right-40 size-[28rem] rounded-full bg-pink/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-breathe absolute -bottom-48 -left-32 size-[26rem] rounded-full bg-peach/20 blur-3xl [animation-delay:-3s]"
      />
      <h2 id="vision-title" className="sr-only">
        Vision and mission
      </h2>
      <Container className="relative flex flex-col items-center gap-12 text-center">
        <Parallax distance={60}>
          <figure className="mx-auto w-full max-w-[16rem]">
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
        <div className="grid max-w-4xl gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <h3 className="text-lg font-medium text-circle">Vision</h3>
            <p className="mt-3 font-heading text-2xl leading-snug md:text-[2rem]">
              A stress-free, smiling world, as envisioned by Gurudev Sri Sri Ravi Shankar.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <h3 className="text-lg font-medium text-circle">Mission</h3>
            <p className="mt-3 font-heading text-2xl leading-snug md:text-[2rem]">
              To reach every individual, and help them put this practical knowledge to work in daily life.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
