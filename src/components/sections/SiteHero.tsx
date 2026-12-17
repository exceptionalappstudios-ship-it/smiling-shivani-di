import { Facebook, Instagram, Twitter } from 'lucide-react'
import { MinimalistHero } from '@/components/ui/minimalist-hero'
import { contact, images, navLinks } from '@/content/site'

export function SiteHero() {
  return (
    <MinimalistHero
      logoText="Shivani Patel"
      navLinks={navLinks}
      mainText="Art of Living faculty since 2012. Shivani teaches breathwork, meditation and life skills to children, students, families and workplaces. Your first half-hour session is free."
      readMoreLink="#contact"
      readMoreText="Book your free session"
      readMoreClassName="mt-6 rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground no-underline transition-colors hover:bg-primary/85"
      imageSrc={images.hero}
      imageAlt="Silhouette of a person meditating at sunrise"
      overlayText={{ part1: 'Spreading', part2: 'smiles.' }}
      socialLinks={[
        { icon: Instagram, href: contact.social.instagram, label: 'Shivani Patel on Instagram' },
        { icon: Facebook, href: contact.social.facebook, label: 'Shivani Patel on Facebook' },
        { icon: Twitter, href: contact.social.x, label: 'Shivani Patel on X' },
      ]}
      locationText={contact.location}
      className="h-auto min-h-svh gap-10"
      circleClassName="bg-circle h-[280px] w-[280px] md:h-[340px] md:w-[340px] lg:h-[460px] lg:w-[460px]"
      imageClassName="scale-100 aspect-[4/5] w-52 rounded-t-full rounded-b-[2.5rem] shadow-[0_30px_60px_-30px_rgba(62,46,88,0.55)] md:w-56 lg:w-72"
      headingClassName="font-heading font-medium tracking-tight leading-[0.95] text-6xl md:pl-8 md:text-left md:text-5xl lg:text-6xl xl:text-7xl"
      fallbackImageSrc={`${import.meta.env.BASE_URL}images/hero-fallback.svg`}
    />
  )
}
