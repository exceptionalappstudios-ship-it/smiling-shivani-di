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

// Photos live in /public/images. BASE_URL keeps the paths working on GitHub Pages.
const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const images = {
  hero: img('shivani-hero.webp'),
  about: img('shivani-about.webp'),
  withGurudev: img('shivani-with-gurudev.webp'),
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

// Gallery order matters: the grid is built for wide, tall, normal, normal, tall, wide, normal, normal.
// CONFIRM captions with Shivani.
export const moments = [
  { src: img('moment-parul-meditation.webp'), alt: 'Hundreds of students meditating on a field at sunrise, facing a stage at Parul University', caption: 'Group meditation at Parul University', span: 'wide' },
  { src: img('moment-painted-hands.webp'), alt: 'Shivani laughing and holding up hands covered in red paint', caption: 'Hands-on fun during a program', span: 'tall' },
  { src: img('moment-classroom.webp'), alt: 'Shivani speaking to a full classroom of college students', caption: 'Session with college students', span: 'normal' },
  { src: img('moment-auditorium.webp'), alt: 'Shivani on stage in an auditorium, with meditation music on the screen behind her', caption: 'Guided meditation for students', span: 'normal' },
  { src: img('moment-rooftop-1.webp'), alt: 'Participants at an outdoor rooftop workshop following an exercise led by Shivani', caption: 'Outdoor workshop', span: 'tall' },
  { src: img('moment-satsang-hall.webp'), alt: 'Shivani dressed in white, speaking with a microphone in front of a portrait of Gurudev framed in marigolds', caption: 'Leading a session', span: 'wide', position: '50% 78%' },
  { src: img('moment-group.webp'), alt: 'Shivani with a large group of young participants after a program', caption: 'With participants after a program', span: 'normal' },
  { src: img('moment-rooftop-2.webp'), alt: 'Shivani speaking to participants seated around tables at a rooftop workshop', caption: 'Workshop in progress', span: 'normal' },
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
