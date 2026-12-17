import { useEffect, useState, type FormEvent } from 'react'
import { Check, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { allPrograms, contact, whatsappLink } from '@/content/site'
import { Container, SmileMark } from './Section'

const whoOptions = ['An adult looking for myself', 'A student', 'A parent', 'A teacher', 'School, college or company']
const programOptions = ['Not sure yet', ...allPrograms, 'A seminar or talk']

const selectClass =
  'leaf-xs h-11 w-full border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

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
      <Container className="flex flex-col items-center gap-12">
        <Reveal className="max-w-xl text-center">
          <h2 className="text-[2rem] leading-[1.05] font-medium tracking-tight md:text-[2.9rem]">
            Book your free half-hour session
          </h2>
          <SmileMark className="mx-auto mt-3" />
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Tell Shivani a little about yourself. The form opens WhatsApp with your message ready to send. Nothing is
            stored on this website.
          </p>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-semibold text-primary hover:underline"
              >
                <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp Shivani
              </a>
            </li>
            <li>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-3 font-semibold text-primary hover:underline"
              >
                <Phone className="size-5" aria-hidden="true" /> Call {contact.phoneDisplay}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="w-full max-w-xl">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="leaf space-y-5 bg-card p-6 shadow-[0_30px_60px_-40px_rgba(62,46,88,0.5)] ring-1 ring-border md:p-8"
          >
            <div className="space-y-2">
              <Label htmlFor="f-name">Your name</Label>
              <Input
                id="f-name"
                autoComplete="name"
                maxLength={80}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={nameError || undefined}
                aria-describedby={nameError ? 'f-name-error' : undefined}
                className="leaf-xs h-11 text-base"
              />
              {nameError && (
                <p id="f-name-error" className="text-sm text-destructive">
                  Enter your name so Shivani knows who is writing.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="f-who">I am</Label>
              <select id="f-who" value={who} onChange={(e) => setWho(e.target.value)} className={selectClass}>
                {whoOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="f-program">Program I'm interested in</Label>
              <select
                id="f-program"
                value={program}
                onChange={(e) => onProgramChange(e.target.value)}
                className={selectClass}
              >
                {programOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="f-message">
                Message <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Textarea
                id="f-message"
                rows={4}
                maxLength={600}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="leaf-xs text-base"
              />
            </div>
            <Button
              type="submit"
              className="leaf-sm h-12 w-full px-6 text-base transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              {sent ? (
                <>
                  <Check className="size-5" aria-hidden="true" /> WhatsApp opened
                </>
              ) : (
                'Send on WhatsApp'
              )}
            </Button>
            <p role="status" className="sr-only">
              {sent ? 'WhatsApp opened with your message. Press send there to reach Shivani.' : ''}
            </p>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
