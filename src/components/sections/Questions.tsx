import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Building2, Compass, MessageCircle, Plus, Sparkles, Sprout } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Reveal } from '@/components/motion/Reveal'
import { faqs, whatsappLink } from '@/content/site'
import { cn } from '@/lib/utils'
import { Container, SmileMark } from './Section'

// Solid sky band (sky pastel over the page colour), so the wave on top can match it exactly.
const BAND = '#E6EDF7'

// One pastel icon per question, in the order of `faqs`.
const looks: { icon: LucideIcon; tint: string; ink: string }[] = [
  { icon: Sparkles, tint: 'bg-butter', ink: 'text-[#B06F0E]' },
  { icon: Sprout, tint: 'bg-mint', ink: 'text-[#2F6A4C]' },
  { icon: Compass, tint: 'bg-pink', ink: 'text-[#9C3A5C]' },
  { icon: Building2, tint: 'bg-secondary', ink: 'text-[#5A3F8C]' },
]

// Two wave shapes the top edge flows between as the section scrolls in.
const WAVE_FROM = 'M0,80 C240,80 480,80 720,80 C960,80 1200,80 1440,80 L1440,120 L0,120 Z'
const WAVE_TO = 'M0,64 C240,6 480,6 720,52 C960,98 1200,98 1440,26 L1440,120 L0,120 Z'

export function Questions() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] })
  const wave = useTransform(scrollYProgress, [0, 1], still ? [WAVE_TO, WAVE_TO] : [WAVE_FROM, WAVE_TO])

  return (
    <section
      ref={ref}
      id="questions"
      className="relative mt-16 scroll-mt-20 pt-14 pb-20 md:mt-24 md:pb-32"
      style={{ backgroundColor: BAND }}
    >
      {/* Wavy top edge that rises out of the gallery as the section scrolls in */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -top-[59px] h-[60px] w-full md:-top-[99px] md:h-[100px]"
      >
        <motion.path d={wave} fill={BAND} />
      </svg>

      <Container className="relative flex flex-col items-center gap-10">
        <Reveal className="text-center">
          <h2 className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]">Have a question?</h2>
          <SmileMark className="mx-auto mt-3" />
          <p className="mt-4 text-lg text-muted-foreground">Here are the ones Shivani hears most often.</p>
        </Reveal>

        <Accordion type="single" collapsible className="grid w-full max-w-3xl gap-4">
          {faqs.map((f, i) => {
            const look = looks[i % looks.length]
            const Icon = look.icon
            return (
              <Reveal key={f.q} delay={i * 0.08} y={28}>
                <AccordionItem
                  value={f.q}
                  className="leaf-md border-0 bg-white/70 px-4 ring-1 ring-white transition duration-300 hover:bg-white data-[state=open]:bg-white data-[state=open]:shadow-[0_24px_50px_-28px_rgba(62,46,88,0.45)] md:px-6"
                >
                  <AccordionTrigger className="items-center gap-4 py-5 text-left font-heading text-lg font-normal hover:no-underline md:text-xl **:data-[slot=accordion-trigger-icon]:hidden">
                    <span
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-full',
                        look.tint,
                        look.ink,
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1">{f.q}</span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:bg-primary group-aria-expanded/accordion-trigger:text-primary-foreground">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pr-2 pb-5 pl-[3.75rem] text-base leading-relaxed text-foreground/75">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              </Reveal>
            )
          })}
        </Accordion>

        <Reveal delay={0.3} className="w-full max-w-3xl">
          <div className="leaf flex flex-col items-center gap-4 bg-plum-ink px-6 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left md:px-8">
            <div>
              <p className="font-heading text-2xl">Still curious?</p>
              <p className="mt-1 text-white/75">Ask Shivani directly on WhatsApp.</p>
            </div>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="leaf-sm inline-flex shrink-0 items-center gap-2 bg-white px-5 py-3 font-semibold text-plum-ink transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <MessageCircle className="size-5" aria-hidden="true" /> Message on WhatsApp
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
