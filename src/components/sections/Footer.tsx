import { contact, navLinks } from '@/content/site'
import { Container } from './Section'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-heading text-2xl">Shivani Patel</p>
          <p className="mt-1 text-muted-foreground">Spreading smiles through the Art of Living since 2012.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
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
