import { useEffect, useState, type FormEvent } from 'react'
import { Check, Clock, Gift, HeartHandshake, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { allPrograms, contact, images, whatsappLink } from '@/content/site'
import { cn } from '@/lib/utils'
import { Container, SmileMark } from './Section'

const whoOptions = ['An adult looking for myself', 'A student', 'A parent', 'A teacher', 'School, college or company']
const programOptions = ['Not sure yet', ...allPrograms, 'A seminar or talk']

const fieldClass =
  'leaf-xs h-12 w-full border border-[#E3D8E8] bg-white px-4 text-base shadow-[inset_0_1px_2px_rgba(62,46,88,0.06)] outline-none transition placeholder:text-foreground/40 focus-visible:border-accent focus-visible:ring-4 focus-visible:ring-accent/20'

const promises = [
  { icon: Gift, text: 'Free' },
  { icon: Clock, text: '30 minutes' },
  { icon: HeartHandshake, text: 'No obligation' },
]

export function Contact({ program, onProgramChange }: { program: string; onProgramChange: (p: string) => void }) {
  const [name, setName] = useState('')
  const [who, setWho] = useState(whoOptions[0])
  const [message, setMessage] = useState('')
  const [nameError, setNameError] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!sent) return
    const t = setTimeout(() => setSent(false), 4000)
    return () => clearTimeout(t)
  }, [sent])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setNameError(true)
      document.getElementById('f-name')?.focus()
      return
    }
    setNameError(false)
    const text = [
      `Hi Shivani, I'd like to book the free introductory session.`,
      `Name: ${trimmed}`,
      `I am: ${who}`,
      `Interested in: ${program}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-peach/45 py-20 md:py-32">
      <Container className="flex flex-col items-center gap-10">
        <Reveal className="max-w-xl text-center">
          <h2 className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]">
            Book your free half-hour session
          </h2>
          <SmileMark className="mx-auto mt-3" />
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Tell Shivani a little about yourself. The form opens WhatsApp with your message ready to send. Nothing is
            stored on this website.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="leaf-sm inline-flex items-center gap-2.5 bg-mint px-5 py-3 font-semibold text-[#225C3F] shadow-[0_10px_24px_-14px_rgba(47,106,76,0.8)] ring-1 ring-white transition hover:-translate-y-0.5 active:scale-95"
            >
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp Shivani
            </a>
            <a
              href={contact.phoneHref}
              className="leaf-sm inline-flex items-center gap-2.5 bg-butter px-5 py-3 font-semibold text-[#7A4A06] shadow-[0_10px_24px_-14px_rgba(176,111,14,0.8)] ring-1 ring-white transition hover:-translate-y-0.5 active:scale-95"
            >
              <Phone className="size-5" aria-hidden="true" /> Call {contact.phoneDisplay}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="w-full max-w-5xl">
          <div className="leaf grid overflow-hidden bg-white/80 shadow-[0_40px_80px_-50px_rgba(62,46,88,0.6)] ring-1 ring-white md:grid-cols-[5fr_7fr]">
            {/* Picture */}
            <div className="relative bg-pink/60 p-5 md:p-7">
              <img
                src={images.contact}
                alt="Shivani laughing and holding up hands covered in red paint"
                loading="lazy"
                className="h-64 w-full rounded-t-[10rem] rounded-b-[1.5rem] object-cover object-[50%_25%] shadow-lg ring-4 ring-white sm:h-80 md:h-full md:min-h-[30rem]"
              />
              <div className="animate-float leaf-sm absolute right-8 bottom-8 bg-butter px-4 py-2.5 shadow-lg ring-1 ring-white md:right-10 md:bottom-10">
                <p className="font-heading text-xl leading-none text-plum-ink">Free</p>
                <p className="text-xs font-semibold text-[#7A4A06]">30 min session</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-6 p-6 text-left md:p-9">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-foreground/70">
                {promises.map(({ icon: Icon, text }) => (
                  <li key={text} className="inline-flex items-center gap-1.5">
                    <Icon className="size-4 text-accent" aria-hidden="true" /> {text}
                  </li>
                ))}
              </ul>

              <div className="space-y-2">
                <Label htmlFor="f-name" className="text-base">
                  Your name
                </Label>
                <Input
                  id="f-name"
                  autoComplete="name"
                  maxLength={80}
                  required
                  placeholder="e.g. Priya Shah"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={nameError || undefined}
                  aria-describedby={nameError ? 'f-name-error' : undefined}
                  className={fieldClass}
                />
                {nameError && (
                  <p id="f-name-error" className="text-sm text-destructive">
                    Enter your name so Shivani knows who is writing.
                  </p>
                )}
              </div>

              <fieldset className="space-y-2.5">
                <legend className="mb-2.5 text-base font-medium">I am</legend>
                <div className="flex flex-wrap gap-2">
                  {whoOptions.map((o) => (
                    <label key={o} className="cursor-pointer">
                      <input
                        type="radio"
                        name="who"
                        value={o}
                        checked={who === o}
                        onChange={() => setWho(o)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          'leaf-xs inline-flex items-center gap-1.5 bg-secondary/70 px-3.5 py-2 text-sm font-semibold transition',
                          'peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-4 peer-focus-visible:ring-accent/30 hover:bg-secondary',
                        )}
                      >
                        {who === o && <Check className="size-3.5" aria-hidden="true" />}
                        {o}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="space-y-2">
                <Label htmlFor="f-program" className="text-base">
                  Program I'm interested in
                </Label>
                <select
                  id="f-program"
                  value={program}
                  onChange={(e) => onProgramChange(e.target.value)}
                  className={fieldClass}
                >
                  {programOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="f-message" className="text-base">
                  Message <span className="font-normal text-muted-foreground">(optional)</span>
                </Label>
                <Textarea
                  id="f-message"
                  rows={3}
                  maxLength={600}
                  placeholder="Anything you'd like Shivani to know"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={cn(fieldClass, 'h-auto min-h-24 py-3')}
                />
              </div>

              <Button
                type="submit"
                className="leaf-sm h-14 w-full gap-2.5 bg-primary px-6 text-lg font-semibold shadow-[0_16px_30px_-14px_rgba(94,71,133,0.9)] transition-transform hover:-translate-y-0.5 hover:bg-primary/90 active:scale-[0.98]"
              >
                {sent ? (
                  <>
                    <Check className="size-5" aria-hidden="true" /> WhatsApp opened
                  </>
                ) : (
                  <>
                    <MessageCircle className="size-5" aria-hidden="true" /> Send on WhatsApp
                  </>
                )}
              </Button>
              <p role="status" className="sr-only">
                {sent ? 'WhatsApp opened with your message. Press send there to reach Shivani.' : ''}
              </p>
            </form>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
