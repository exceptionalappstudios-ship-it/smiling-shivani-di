import { useState, type FormEvent } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { allPrograms, contact, whatsappLink } from '@/content/site'
import { Container } from './Section'

const whoOptions = ['An adult looking for myself', 'A student', 'A parent', 'A teacher', 'School, college or company']
const programOptions = ['Not sure yet', ...allPrograms, 'A seminar or talk']

const selectClass =
  'h-11 w-full rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

export function Contact({ program, onProgramChange }: { program: string; onProgramChange: (p: string) => void }) {
  const [name, setName] = useState('')
  const [who, setWho] = useState(whoOptions[0])
  const [message, setMessage] = useState('')
  const [nameError, setNameError] = useState(false)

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
  }

  return (
    <section id="contact" className="scroll-mt-6 py-24 md:py-32">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-20">
        <div className="max-w-md">
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-[2.75rem]">
            Book your free half-hour session
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Tell Shivani a little about yourself. The form opens WhatsApp with your message ready to send. Nothing is
            stored on this website.
          </p>
          <ul className="mt-8 space-y-3">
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
              <a href={contact.phoneHref} className="inline-flex items-center gap-3 font-semibold text-primary hover:underline">
                <Phone className="size-5" aria-hidden="true" /> Call {contact.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-3xl bg-card p-6 ring-1 ring-border md:p-8"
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
              className="h-11 text-base"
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
              className="text-base"
            />
          </div>
          <Button type="submit" className="h-11 w-full rounded-full px-6 text-base">
            Send on WhatsApp
          </Button>
        </form>
      </Container>
    </section>
  )
}
