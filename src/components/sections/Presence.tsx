import { presence, type Organisation } from '@/content/site'
import { cn } from '@/lib/utils'
import { Container, SectionHead } from './Section'

const groupColor: Record<string, { dot: string; badge: string }> = {
  Education: { dot: 'bg-[#8F6FBD]', badge: 'bg-[#8F6FBD]/15 text-[#6B4FA0]' },
  Companies: { dot: 'bg-[#E39A2F]', badge: 'bg-[#E39A2F]/15 text-[#9A5E0E]' },
  'Public service': { dot: 'bg-[#5E9E7D]', badge: 'bg-[#5E9E7D]/15 text-[#356B50]' },
}

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z ]/g, '')
    .split(' ')
    .filter((w) => w.length > 2 && !['and', 'the', 'USA', 'Mexico'].includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

type Item = Organisation & { group: string }
const all: Item[] = presence.flatMap((g) => g.names.map((o) => ({ ...o, group: g.group })))
const rows = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)]

function Card({ name, logo, dark, group }: Item) {
  return (
    <li className="leaf flex w-56 shrink-0 flex-col items-center gap-3 bg-card px-5 pt-5 pb-4 ring-1 ring-border md:w-64">
      <div
        className={cn('leaf-sm flex h-20 w-full items-center justify-center px-4', dark ? 'bg-[#1B2B4B]' : 'bg-white')}
      >
        {logo ? (
          <img src={logo} alt="" loading="lazy" className="h-14 w-auto max-w-full object-contain" />
        ) : (
          <span
            className={cn(
              'flex size-14 items-center justify-center rounded-full font-heading text-xl font-medium',
              groupColor[group].badge,
            )}
          >
            {initials(name)}
          </span>
        )}
      </div>
      <p className="flex items-center gap-2 text-center text-sm font-semibold">
        <span className={cn('size-1.5 shrink-0 rounded-full', groupColor[group].dot)} aria-hidden="true" />
        {name}
      </p>
    </li>
  )
}

export function Presence() {
  return (
    <section id="presence" className="scroll-mt-20 overflow-hidden bg-mint/45 py-20 md:py-32">
      <Container>
        <SectionHead title="Where Shivani has taught">
          Seminars, workshops and programs at more than 20 schools, universities, companies and public institutions, in
          India and abroad.
        </SectionHead>
        <ul
          className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
          aria-label="Key"
        >
          {presence.map((g) => (
            <li key={g.group} className="flex items-center gap-2">
              <span className={cn('size-2 rounded-full', groupColor[g.group].dot)} aria-hidden="true" />
              {g.group}
            </li>
          ))}
        </ul>
      </Container>

      {/* Full list for screen readers; the moving rows are decorative copies */}
      <ul className="sr-only">
        {presence.map((g) => (
          <li key={g.group}>
            {g.group}: {g.names.map((o) => o.name).join(', ')}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="grid gap-4">
        {rows.map((row, r) => (
          <div key={r} className="marquee overflow-hidden">
            <ul
              className="marquee-track flex w-max gap-4 pr-4"
              style={{
                animationDirection: r === 1 ? 'reverse' : undefined,
                ['--marquee-duration' as string]: r === 1 ? '60s' : '50s',
              }}
            >
              {[...row, ...row].map((item, i) => (
                <Card key={i} {...item} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
