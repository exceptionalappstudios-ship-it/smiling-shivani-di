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
      imageAlt="Shivani Patel smiling as she speaks into a microphone"
      overlayText={{ part1: 'Spreading', part2: 'smiles.' }}
      socialLinks={[
        { icon: Instagram, href: contact.social.instagram, label: 'Shivani Patel on Instagram' },
        { icon: Facebook, href: contact.social.facebook, label: 'Shivani Patel on Facebook' },
        { icon: Twitter, href: contact.social.x, label: 'Shivani Patel on X' },
      ]}
      locationText={contact.location}
      className="h-auto min-h-svh gap-10 bg-transparent"
      circleClassName="bg-circle h-[280px] w-[280px] md:h-[340px] md:w-[340px] lg:h-[460px] lg:w-[460px]"
      imageClassName="hero-cutout scale-100 -translate-y-4 w-[17.5rem] md:w-[21rem] lg:w-[27.5rem]"
      headingClassName="font-heading font-medium tracking-tight leading-[0.95] text-6xl md:pl-8 md:text-left md:text-5xl lg:text-6xl xl:text-7xl"
      fallbackImageSrc={images.about}
    />
  )
}
