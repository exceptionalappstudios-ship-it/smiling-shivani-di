import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqs, whatsappLink } from '@/content/site'
import { Reveal } from '@/components/motion/Reveal'
import { Container, SmileMark } from './Section'

export function Questions() {
  return (
    <section id="questions" className="scroll-mt-20 bg-sky/50 py-20 md:py-32">
      <Container className="flex flex-col items-center gap-10">
        <Reveal className="text-center">
          <h2 className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]">Common questions</h2>
          <SmileMark className="mx-auto mt-3" />
          <p className="mt-4 text-lg text-muted-foreground">
            Anything else? Message Shivani on{' '}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-4"
            >
              WhatsApp
            </a>
            .
          </p>
        </Reveal>
        <Accordion type="single" collapsible className="w-full max-w-3xl">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="py-5 text-left font-heading text-lg font-normal">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}
