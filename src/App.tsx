import { useState } from 'react'
import { About } from '@/components/sections/About'
import { BackgroundIcons } from '@/components/sections/BackgroundIcons'
import { Contact } from '@/components/sections/Contact'
import { FloatingWhatsApp } from '@/components/sections/FloatingWhatsApp'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Impact } from '@/components/sections/Impact'
import { Moments } from '@/components/sections/Moments'
import { Presence } from '@/components/sections/Presence'
import { Programs } from '@/components/sections/Programs'
import { Questions } from '@/components/sections/Questions'
import { ScrollProgress } from '@/components/sections/ScrollProgress'
import { StickyNav } from '@/components/sections/StickyNav'
import { Vision } from '@/components/sections/Vision'

export default function App() {
  const [program, setProgram] = useState('Not sure yet')

  return (
    <div className="relative isolate">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <StickyNav />
      <BackgroundIcons />
      <Hero />
      <main id="main">
        <Impact />
        <About />
        <Programs onAsk={setProgram} />
        <Vision />
        <Presence />
        <Moments />
        {/* Testimonials: add once real, named testimonials (with permission) are collected. */}
        <Questions />
        <Contact program={program} onProgramChange={setProgram} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
