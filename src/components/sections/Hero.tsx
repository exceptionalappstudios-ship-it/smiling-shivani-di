import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Facebook, Instagram, MapPin, Twitter } from 'lucide-react'
import { contact, images } from '@/content/site'

// Scroll-driven hero.
// Start: the portrait sits large in the centre, wrapped in a slowly turning ring of
// "Spreading smiles" text. As the visitor scrolls, the ring fades away, the portrait settles
// into its place, and the headline flies out from the portrait into its own place, followed by
// the description and the call to action. The final layout is the real layout: the start state
// is computed from it, so it works the same on mobile (stacked) and desktop (side by side).

const ringText = 'Spreading smiles • Spreading smiles • Spreading smiles • '

const socials = [
  { icon: Instagram, href: contact.social.instagram, label: 'Shivani Patel on Instagram' },
  { icon: Facebook, href: contact.social.facebook, label: 'Shivani Patel on Facebook' },
  { icon: Twitter, href: contact.social.x, label: 'Shivani Patel on X' },
]

export function Hero() {
  const still = !!useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState({ px: 0, py: 0, hx: 0, hy: 0, scale: 1.2 })

  // Measure how far the portrait and headline sit from the centre of the screen in the final layout.
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => {
      const s = stage.getBoundingClientRect()
      const p = portraitRef.current!.getBoundingClientRect()
      const h = headlineRef.current!.getBoundingClientRect()
      const cx = s.left + s.width / 2
      const cy = s.top + s.height / 2
      const scale = Math.max(1, Math.min((s.width * 0.62) / p.width, (s.height * 0.5) / p.height, 1.35))
      // The headline starts where the ring text was: right of the ring on wide screens, below it on phones.
      const ringR = (p.width / 2) * 1.34 * scale
      const wide = false // headline always sits below the portrait
      const startX = wide ? cx + ringR + h.width * 0.2 : cx
      const startY = wide ? cy : cy + ringR * 1.02
      setGeo({
        px: cx - (p.left + p.width / 2),
        py: cy - (p.top + p.height / 2),
        hx: startX - (h.left + h.width / 2),
        hy: startY - (h.top + h.height / 2),
        scale,
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const done = useMotionValue(1)
  const p = still ? done : scrollYProgress

  // Portrait: centre → its place.
  const portraitX = useTransform(p, [0, 0.55], [geo.px, 0])
  const portraitY = useTransform(p, [0, 0.55], [geo.py, 0])
  const portraitScale = useTransform(p, [0, 0.55], [geo.scale, 1])

  // Ring of text around the portrait: fades and widens away.
  const ringOpacity = useTransform(p, [0, 0.12], [1, 0])
  const ringScale = useTransform(p, [0, 0.12], [1, 1.2])

  // The ring becomes a smile: a marigold curve draws itself under the portrait and the words
  // "Spreading smiles" slide along it. The words then fade as the headline takes over; the
  // smile curve stays as the hero's signature mark.
  const smileDraw = useTransform(p, [0.13, 0.3], [0, 1])
  const smileOpacity = useTransform(p, [0.12, 0.14], [0, 1])
  const dimples = useTransform(p, [0.27, 0.33], [0, 1])
  const smileTextOpacity = useTransform(p, [0.16, 0.24, 0.34, 0.42], [0, 1, 1, 0])
  const smileTextOffset = useTransform(p, [0.16, 0.32], ['10%', '50%'])

  // Headline: rises from the smile and lands in place.
  const headX = useTransform(p, [0.3, 0.66], [geo.hx, 0])
  const headY = useTransform(p, [0.3, 0.66], [geo.hy, 0])
  const headScale = useTransform(p, [0.3, 0.66], [0.5, 1])
  const headOpacity = useTransform(p, [0.32, 0.46], [0, 1])

  // Description and actions rise in last.
  const restOpacity = useTransform(p, [0.62, 0.86], [0, 1])
  const restY = useTransform(p, [0.62, 0.86], [24, 0])

  // "Scroll" hint at the start.
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0])

  return (
    <section ref={sectionRef} id="top" aria-label="Introduction" className={still ? 'relative' : 'relative h-[230svh]'}>
      <div
        ref={stageRef}
        className={
          (still ? 'relative min-h-svh' : 'sticky top-0 h-svh overflow-hidden') + ' hero-stage flex items-center'
        }
      >
        {/* Happy pastel blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]"
        >
          <div className="animate-breathe absolute -top-24 -left-24 size-80 rounded-full bg-peach/80 blur-3xl md:size-[28rem]" />
          <div className="animate-breathe absolute top-1/3 -right-28 size-72 rounded-full bg-mint/80 blur-3xl [animation-delay:-2s] md:size-[26rem]" />
          <div className="animate-breathe absolute -bottom-24 left-1/4 size-72 rounded-full bg-butter/90 blur-3xl [animation-delay:-4s] md:size-[24rem]" />
          <div className="animate-breathe absolute top-10 left-1/2 size-56 rounded-full bg-pink/70 blur-3xl [animation-delay:-3s]" />
        </div>
        <div className="mx-auto grid w-full max-w-[86rem] items-center justify-items-center gap-6 px-6 pt-28 pb-8 sm:px-8 md:px-12 lg:gap-6 lg:pt-20 [@media(max-height:700px)]:pt-24">
          {/* Portrait */}
          <div ref={portraitRef} className="relative z-10 size-[var(--d)]">
            <motion.div style={{ x: portraitX, y: portraitY, scale: portraitScale }} className="relative size-full">
              {/* Text ring */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                style={{ opacity: ringOpacity, scale: ringScale }}
                className="pointer-events-none absolute -inset-[17%] size-[134%] overflow-visible"
              >
                <g className="animate-spin-slow origin-center [transform-box:fill-box]">
                  <path id="ring-path" d="M250,250 m-225,0 a225,225 0 1,1 450,0 a225,225 0 1,1 -450,0" fill="none" />
                  <text className="fill-plum-ink font-heading" fontSize="34" letterSpacing="1">
                    <textPath href="#ring-path" textLength="1400" lengthAdjust="spacing">
                      {ringText}
                    </textPath>
                  </text>
                </g>
              </motion.svg>
              {/* Breathing circle */}
              <div className="animate-breathe absolute inset-0 rounded-full bg-circle" />
              {/* Cut-out portrait: rises out of the top of the circle, clipped to it below the centre */}
              <img
                src={images.hero}
                alt="Shivani Patel smiling as she speaks into a microphone"
                width={763}
                height={853}
                fetchPriority="high"
                className="hero-portrait absolute bottom-0 left-1/2 max-w-none -translate-x-1/2"
              />
              {/* The smile: a tapered brush-stroke grin with dimples, drawn under the circle,
                  with the words riding along it */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="pointer-events-none absolute -inset-[17%] size-[134%] overflow-visible"
              >
                <defs>
                  <linearGradient id="smile-grad" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#F2A93B" />
                    <stop offset="0.5" stopColor="#EE8A3C" />
                    <stop offset="1" stopColor="#E46F6A" />
                  </linearGradient>
                  {/* Reveals the grin from left to right as the page scrolls */}
                  <mask id="smile-mask" maskUnits="userSpaceOnUse" x="0" y="300" width="500" height="260">
                    <motion.path
                      d="M58,394 Q250,606 442,394"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="60"
                      strokeLinecap="round"
                      style={{ pathLength: smileDraw }}
                    />
                  </mask>
                </defs>
                <path id="smile-text-path" d="M104,470 Q250,620 396,470" fill="none" />
                <motion.g style={{ opacity: smileOpacity }}>
                  {/* Crescent: full in the middle, tapering to fine points */}
                  <path
                    d="M62,392 Q250,606 438,392 Q250,584 62,392 Z"
                    fill="url(#smile-grad)"
                    stroke="url(#smile-grad)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    mask="url(#smile-mask)"
                  />
                  {/* Dimples */}
                  <motion.g style={{ opacity: dimples, scale: dimples }} className="origin-center [transform-box:fill-box]">
                    <path d="M46,364 Q66,384 62,414" fill="none" stroke="#F2A93B" strokeWidth="7" strokeLinecap="round" />
                  </motion.g>
                  <motion.g style={{ opacity: dimples, scale: dimples }} className="origin-center [transform-box:fill-box]">
                    <path d="M454,364 Q434,384 438,414" fill="none" stroke="#E46F6A" strokeWidth="7" strokeLinecap="round" />
                  </motion.g>
                </motion.g>
                <motion.text
                  className="fill-plum-ink font-heading"
                  fontSize="27"
                  letterSpacing="1.5"
                  textAnchor="middle"
                  style={{ opacity: smileTextOpacity }}
                >
                  <motion.textPath href="#smile-text-path" startOffset={smileTextOffset}>
                    Spreading smiles
                  </motion.textPath>
                </motion.text>
              </svg>
            </motion.div>
          </div>

          {/* Words */}
          <div className="relative z-20 mt-[calc(var(--d)*0.27)] max-w-3xl text-center">
            <div ref={headlineRef} className="inline-block">
              <motion.h1
                style={{ x: headX, y: headY, scale: headScale, opacity: headOpacity }}
                className="font-heading text-5xl leading-[0.95] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl lg:whitespace-nowrap xl:text-[5.5rem] [@media(max-height:700px)]:text-4xl"
              >
                Spreading smiles.
              </motion.h1>
            </div>

            <motion.div style={{ opacity: restOpacity, y: restY }}>
              <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-foreground/80 sm:mt-5 sm:text-lg lg:max-w-2xl text-balance">
                Art of Living faculty since 2012. Shivani teaches breathwork, meditation and life skills to children,
                students, families and workplaces. Your first half-hour session is free.
              </p>
              <div className="mt-6 flex items-center justify-center gap-2.5 sm:mt-7 sm:gap-3">
                <a
                  href="#contact"
                  className="leaf-sm bg-primary px-5 py-3.5 font-semibold whitespace-nowrap text-primary-foreground sm:px-7 shadow-[0_12px_30px_-12px_rgba(94,71,133,0.8)] transition-transform hover:-translate-y-0.5 active:scale-95"
                >
                  Connect with me
                </a>
                <a
                  href="#programs"
                  className="leaf-sm px-5 py-3.5 font-semibold whitespace-nowrap text-primary ring-1 sm:px-6 ring-primary/40 transition-colors hover:bg-secondary"
                >
                  See programs
                </a>
              </div>
              <div className="mt-6 flex items-center justify-center gap-5 text-foreground/60 sm:mt-8 [@media(max-height:700px)]:hidden">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="transition-colors hover:text-primary"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                ))}
                <span className="inline-flex items-center gap-1.5 text-sm">
                  <MapPin className="size-4" aria-hidden="true" /> {contact.location}
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {!still && (
          <motion.p
            aria-hidden="true"
            style={{ opacity: hintOpacity }}
            className="absolute inset-x-0 bottom-6 text-center text-sm font-semibold text-foreground/50"
          >
            Scroll
            <span className="mx-auto mt-2 block h-8 w-px animate-pulse bg-foreground/30" />
          </motion.p>
        )}
      </div>
    </section>
  )
}
