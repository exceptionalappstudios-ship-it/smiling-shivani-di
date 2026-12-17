// Parallax Grid Scroll, adapted from Aceternity UI via 21st.dev:
// https://21st.dev/@manuarora700/components/parallax-scroll
// Changes from the original: plain <img> instead of next/image, page-scroll mode (the original's
// fixed-height inner scroll box is still available with `contained`), the duplicated ref removed,
// real alt text and optional captions, tunable strength, and no motion on small screens or when
// the visitor prefers reduced motion.
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { cn } from '@/lib/utils'

export type ParallaxImage = { src: string; alt: string; caption?: string; position?: string }

function useMinWidth(px: number) {
  const query = `(min-width: ${px}px)`
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

function Tile({
  image,
  style,
  imageClassName,
  tileClassName,
}: {
  image: ParallaxImage
  style?: { y: MotionValue<number>; x: MotionValue<number>; rotateZ: MotionValue<number> }
  imageClassName?: string
  tileClassName?: string
}) {
  return (
    <motion.figure style={style} className={cn('relative m-0 overflow-hidden rounded-2xl', tileClassName)}>
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        width={400}
        height={400}
        className={cn('!m-0 h-80 w-full object-cover object-left-top !p-0', imageClassName)}
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      {image.caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
          {image.caption}
        </figcaption>
      )}
    </motion.figure>
  )
}

export const ParallaxScrollSecond = ({
  images,
  className,
  imageClassName,
  tileClassName,
  gridClassName,
  contained = false,
  strength = { y: 200, x: 200, rotate: 20 },
}: {
  images: ParallaxImage[]
  className?: string
  imageClassName?: string
  /** Classes for each tile (e.g. a custom corner shape). */
  tileClassName?: string
  /** Classes for the inner grid (width, padding). */
  gridClassName?: string
  /** true: the original fixed-height box that scrolls on its own. false (default): follows the page scroll. */
  contained?: boolean
  /** How far the outer columns travel (px) and turn (degrees) over the scroll. */
  strength?: { y: number; x: number; rotate: number }
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const isLarge = useMinWidth(1024)
  const animate = isLarge && !reduceMotion

  const { scrollYProgress } = useScroll(
    contained
      ? { container: ref, offset: ['start start', 'end start'] }
      : { target: ref, offset: ['start end', 'end start'] },
  )

  const translateYFirst = useTransform(scrollYProgress, [0, 1], [0, -strength.y])
  const translateXFirst = useTransform(scrollYProgress, [0, 1], [0, -strength.x])
  const rotateXFirst = useTransform(scrollYProgress, [0, 1], [0, -strength.rotate])

  const translateYThird = useTransform(scrollYProgress, [0, 1], [0, -strength.y])
  const translateXThird = useTransform(scrollYProgress, [0, 1], [0, strength.x])
  const rotateXThird = useTransform(scrollYProgress, [0, 1], [0, strength.rotate])

  const third = Math.ceil(images.length / 3)

  const firstPart = images.slice(0, third)
  const secondPart = images.slice(third, 2 * third)
  const thirdPart = images.slice(2 * third)

  return (
    <div
      ref={ref}
      className={cn('w-full items-start', contained ? 'h-[40rem] overflow-y-auto' : 'overflow-x-clip', className)}
    >
      <div
        className={cn(
          'mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 px-10 py-40 md:grid-cols-2 lg:grid-cols-3',
          gridClassName,
        )}
      >
        <div className="grid gap-10">
          {firstPart.map((el, idx) => (
            <Tile
              key={'grid-1' + idx}
              image={el}
              imageClassName={imageClassName}
              tileClassName={tileClassName}
              style={animate ? { y: translateYFirst, x: translateXFirst, rotateZ: rotateXFirst } : undefined}
            />
          ))}
        </div>
        <div className="grid gap-10">
          {secondPart.map((el, idx) => (
            <Tile key={'grid-2' + idx} image={el} imageClassName={imageClassName} tileClassName={tileClassName} />
          ))}
        </div>
        <div className="grid gap-10">
          {thirdPart.map((el, idx) => (
            <Tile
              key={'grid-3' + idx}
              image={el}
              imageClassName={imageClassName}
              tileClassName={tileClassName}
              style={animate ? { y: translateYThird, x: translateXThird, rotateZ: rotateXThird } : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
