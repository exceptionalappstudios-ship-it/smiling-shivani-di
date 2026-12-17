import { Facebook, Instagram, Twitter } from 'lucide-react'
import { contact, navLinks } from '@/content/site'
import { Container } from './Section'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-secondary/70 py-12">
      <Container className="flex flex-col items-center gap-6 text-center">
        <div>
          <p className="font-heading text-2xl">Shivani Patel</p>
          <p className="mt-1 text-muted-foreground">Spreading smiles through the Art of Living since 2012.</p>
          <div className="mt-4 flex justify-center gap-3">
            {[
              { icon: Instagram, href: contact.social.instagram, label: 'Instagram' },
              { icon: Facebook, href: contact.social.facebook, label: 'Facebook' },
              { icon: Twitter, href: contact.social.x, label: 'X' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Shivani Patel on ${label}`}
                className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-muted-foreground">
          © {year} {contact.name}
        </p>
      </Container>
    </footer>
  )
}
