// All editable website content for Shivani Patel lives here.
// Source: smilingshivani.com (December 2026). Items marked CONFIRM need Shivani's check.

export const contact = {
  name: 'Shivani Patel',
  phoneDisplay: '+91 99985 69377',
  phoneHref: 'tel:+919998569377',
  whatsappNumber: '919998569377',
  location: 'Vadodara, Gujarat', // CONFIRM
  social: {
    instagram: 'https://www.instagram.com/smiling_shivani/',
    facebook: 'https://www.facebook.com/SmilingShivani',
    x: 'https://x.com/SmilingShivani',
  },
} as const

export const whatsappLink = (text?: string) =>
  `https://wa.me/${contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Presence', href: '#presence' },
  { label: 'Questions', href: '#questions' },
  { label: 'Contact', href: '#contact' },
]

// TEMPORARY stock images from Unsplash. Replace with Shivani's own photos before launch
// (put them in /public/images and change these paths, e.g. '/images/hero.jpg').
const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&q=80&fm=jpg`

export const images = {
  hero: unsplash('photo-1506126613408-eca07ce68773', 640, 800),
  about: unsplash('photo-1508672019048-805c876b67e2', 800, 1000),
}

export const impact = [
  { value: '150+', label: 'Art of Living programs taught' },
  { value: '5,000+', label: 'participants' },
  { value: '1,000+', label: 'motivational seminars' },
  { value: '7,000+', label: 'lives touched' },
]

export type Program = { name: string; note: string }
export type ProgramGroup = { audience: string; programs: Program[] }

export const programGroups: ProgramGroup[] = [
  {
    audience: 'Children and teens',
    programs: [
      { name: 'Utkarsha Yoga', note: 'Yoga, breathing and play for children' },
      { name: 'Medha Yoga, Level 1', note: 'Focus, confidence and calm for teenagers' },
      { name: 'Stress Free Exams', note: 'Handling exam pressure with a clear mind' },
    ],
  },
  {
    audience: 'Youth and adults',
    programs: [
      { name: 'Happiness Program', note: 'Breathwork and meditation for everyday life' },
      { name: 'Happiness Program for Youths', note: 'The Happiness Program, shaped for young adults' },
      { name: 'Yes!+', note: 'Energy and direction for college students' },
      { name: 'Health & Happiness', note: 'Simple daily practices for body and mind' },
    ],
  },
  {
    audience: 'Parents and teachers',
    programs: [
      { name: 'Know Your Child', note: 'Understanding and guiding younger children' },
      { name: 'Know Your Teen', note: 'Connecting with your teenager' },
      { name: 'Stress Free Teaching', note: 'Calm, energy and patience in the classroom' },
    ],
  },
  {
    audience: 'Workplaces and communities',
    programs: [
      { name: 'Excellence at Workplace (MSME)', note: 'Stress management and teamwork for MSME teams' },
      { name: 'Prison Smart', note: 'Breathwork and rehabilitation for inmates and staff' },
    ],
  },
]

export const allPrograms = programGroups.flatMap((g) => g.programs.map((p) => p.name))

export const presence = [
  {
    group: 'Education',
    names: ['Parul University', 'SVNIT', 'MSU Baroda', 'Sigma University', "Bhavan's School", 'Poddar World School'],
  },
  {
    group: 'Companies',
    names: ['Reliance Industries', 'Bank of Baroda', 'Heubach', 'IDEX India', 'Celebrity Cruises, USA & Mexico'],
  },
  {
    group: 'Public service',
    names: ['Vadodara Police', 'National Academy of Indian Railways'],
  },
]

// TEMPORARY stock photos: replace with real program photos and accurate captions before launch.
export const moments = [
  { src: unsplash('photo-1545205597-3d9d02c29597', 900, 700), alt: 'A group practising yoga outdoors', caption: 'Group practice', span: 'wide' },
  { src: unsplash('photo-1524178232363-1fb2b075b655', 700, 900), alt: 'A seminar in a full room', caption: 'Seminars and talks', span: 'tall' },
  { src: unsplash('photo-1529156069898-49953e39b3ac', 900, 700), alt: 'Young people sitting together, arms around each other', caption: 'Youth programs', span: 'normal' },
  { src: unsplash('photo-1552664730-d307ca884978', 900, 700), alt: 'A team workshop around a table', caption: 'Workplace programs', span: 'normal' },
] as const

export const faqs = [
  {
    q: 'What happens in the free introductory session?',
    a: "It's a half-hour conversation with Shivani. You talk about what you're looking for (less stress, better focus, more energy, help for your child) and she suggests the program that fits. There's no charge and no obligation.",
  },
  {
    q: 'Do I need any experience with yoga or meditation?',
    a: 'No. The programs are made for complete beginners, and everything is taught step by step.',
  },
  {
    q: 'Which program should I start with?',
    a: 'Most adults start with the Happiness Program. Children usually start with Utkarsha Yoga, and teenagers with Medha Yoga. College students often choose Yes!+. If you are unsure, the free session will help you decide.',
  },
  {
    q: 'Can Shivani run a session at our school, college or company?',
    a: 'Yes. She regularly leads seminars and workshops for schools, universities, companies and public institutions. Use the form below and choose "School, college or company".',
  },
]
