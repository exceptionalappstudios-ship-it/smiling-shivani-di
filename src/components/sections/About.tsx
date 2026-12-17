import type { LucideIcon } from 'lucide-react'
import { BriefcaseBusiness, PencilRuler, Sun } from 'lucide-react'
import { ScrollWords } from '@/components/motion/ScrollWords'
import { images } from '@/content/site'
import { cn } from '@/lib/utils'
import { Parallax } from './Parallax'
import { Container, SmileMark } from './Section'

type Credential = { icon: LucideIcon; big: string; small: string; tint: string; ink: string; float: string }

// Shivani's three credentials as bold, colourful cards.
const credentials: Credential[] = [
  {
    icon: Sun,
    big: 'Since 2012',
    small: 'Art of Living faculty',
    tint: 'bg-butter',
    ink: 'bg-[#E39A2F]',
    float: '[animation-delay:0s]',
  },
  {
    icon: BriefcaseBusiness,
    big: 'MSME trainer',
    small: 'Excellence at Workplace',
    tint: 'bg-pink',
    ink: 'bg-[#DB6F92]',
    float: '[animation-delay:-1.6s]',
  },
  {
    icon: PencilRuler,
    big: 'Architect',
    small: 'by qualification',
    tint: 'bg-mint',
    ink: 'bg-[#5E9E7D]',
    float: '[animation-delay:-3.2s]',
  },
]

function CredentialCard({ c, className }: { c: Credential; className?: string }) {
  const Icon = c.icon
  return (
    <div className={cn('animate-float', c.float, className)}>
      <div
        className={cn(
          'leaf-md flex items-center gap-4 px-5 py-4 text-left shadow-[0_18px_40px_-18px_rgba(62,46,88,0.45)] ring-1 ring-white/70 transition duration-300 hover:-translate-y-1 hover:-rotate-1 hover:shadow-[0_26px_50px_-18px_rgba(62,46,88,0.55)]',
          c.tint,
        )}
      >
        <span
          className={cn('flex size-12 shrink-0 items-center justify-center rounded-full text-white shadow-md', c.ink)}
        >
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span>
          <span className="block font-heading text-xl leading-tight font-medium text-plum-ink">{c.big}</span>
          <span className="block text-sm font-semibold text-foreground/70">{c.small}</span>
        </span>
      </div>
    </div>
  )
}

const paragraphs = [
  'Shivani is an architect by qualification. She became Art of Living faculty at a young age and has spent more than a decade teaching self-development and mental wellbeing, especially to young people.',
  "Today she leads programs for every age, from children's yoga to stress-free exam workshops. She is also a trainer for Art of Living's corporate programs for MSME companies. People who hear her speak remember a clear, confident orator, and a smile that spreads through the whole room.",
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 overflow-hidden py-20 md:py-32">
      <Container className="flex flex-col items-center gap-14 text-center md:gap-16">
        {/* Collage: main photo in the centre, two smaller photos and the credential cards either side */}
        <div className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div className="hidden flex-col items-end gap-8 lg:flex">
            <Parallax distance={160} className="w-52 xl:w-60">
              <img
                src={images.palm}
                alt="Shivani smiling under a palm tree in the evening"
                width={560}
                height={700}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-t-full rounded-b-[1.5rem] object-cover shadow-[0_24px_50px_-28px_rgba(62,46,88,0.6)] ring-4 ring-white"
              />
            </Parallax>
            <CredentialCard c={credentials[0]} className="-mr-6" />
          </div>

          <Parallax distance={70} className="relative mx-auto w-full max-w-sm">
            <img
              src={images.about}
              alt="Shivani Patel smiling, seated on a sofa under a neon sign that reads shine on"
              width={750}
              height={1000}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-t-full rounded-b-[2.5rem] object-cover shadow-[0_30px_60px_-30px_rgba(62,46,88,0.5)] ring-8 ring-white"
            />
          </Parallax>

          <div className="hidden flex-col items-start gap-8 lg:flex">
            <CredentialCard c={credentials[1]} className="-ml-6" />
            <Parallax distance={-120} className="w-52 xl:w-60">
              <img
                src={images.flowers}
                alt="Shivani laughing in front of a flower arch"
                width={525}
                height={700}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-t-full rounded-b-[1.5rem] object-cover shadow-[0_24px_50px_-28px_rgba(62,46,88,0.6)] ring-4 ring-white"
              />
            </Parallax>
            <CredentialCard c={credentials[2]} className="ml-4" />
          </div>
        </div>

        <div className="max-w-3xl">
          <ScrollWords
            as="h2"
            text="An architect who found her calling in teaching people to breathe, smile and grow"
            className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]"
          />
          <SmileMark className="mx-auto mt-3" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/90">
            {paragraphs.map((t) => (
              <ScrollWords key={t.slice(0, 20)} text={t} />
            ))}
          </div>
        </div>

        {/* Phones and tablets: the credential cards as a stack */}
        <div className="grid w-full max-w-md gap-4 lg:hidden">
          {credentials.map((c) => (
            <CredentialCard key={c.big} c={c} />
          ))}
        </div>
      </Container>
    </section>
  )
}
