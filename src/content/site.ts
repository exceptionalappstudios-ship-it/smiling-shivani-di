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
  palm: img('shivani-palm.webp'),
  flowers: img('shivani-flowers.webp'),
  contact: img('shivani-hands.webp'),
}

export const impact = [
  { value: '150+', label: 'Art of Living programs taught' },
  { value: '5,000+', label: 'participants' },
  { value: '1,000+', label: 'motivational seminars' },
  { value: '10,000+', label: 'lives touched' },
]

export type ProgramGroup = {
  audience: string
  line: string
  image: string
  imageAlt: string
  imagePosition?: string
  programs: string[]
}

// One card per audience. Photos are Shivani's own (reused from the gallery).
export const programGroups: ProgramGroup[] = [
  {
    audience: 'Children and teens',
    line: 'Focus, confidence and calm for young minds.',
    image: img('moment-group.webp'),
    imageAlt: 'Young participants gathered with Shivani after a program',
    programs: ['Utkarsha Yoga', 'Medha Yoga, Level 1', 'Stress Free Exams'],
  },
  {
    audience: 'Youth and adults',
    line: 'Breathwork and meditation for everyday life.',
    image: img('moment-parul-meditation.webp'),
    imageAlt: 'Students meditating together on a field at sunrise',
    imagePosition: '50% 70%',
    programs: ['Happiness Program', 'Happiness Program for Youths', 'Yes!+', 'Health & Happiness'],
  },
  {
    audience: 'Parents and teachers',
    line: 'Understand, guide and stay calm with children.',
    image: img('moment-satsang-hall.webp'),
    imageAlt: 'Shivani speaking to a seated group in front of a portrait of Gurudev',
    imagePosition: '50% 75%',
    programs: ['Know Your Child', 'Know Your Teen', 'Stress Free Teaching'],
  },
  {
    audience: 'Workplaces and communities',
    line: 'Calmer teams and stronger communities.',
    image: img('moment-rooftop-1.webp'),
    imageAlt: 'Participants at an outdoor workshop following an exercise led by Shivani',
    imagePosition: '50% 45%',
    programs: ['Excellence at Workplace (MSME)', 'Prison Smart'],
  },
]

export const allPrograms = programGroups.flatMap((g) => g.programs)

// Logos come from each organisation's own website (public/images/logos). Where no logo is set,
// the site shows an initials badge instead. `dark: true` = a light logo that needs a dark tile.
export type Organisation = { name: string; logo?: string; dark?: boolean }

const logo = (file: string) => img(`logos/${file}`)

export const presence: { group: string; names: Organisation[] }[] = [
  {
    group: 'Education',
    names: [
      { name: 'Parul University', logo: logo('parul-university.svg') },
      { name: 'SVNIT', logo: logo('svnit.webp') },
      { name: 'MSU Baroda', logo: logo('msu-baroda.webp') },
      { name: 'Sigma University', logo: logo('sigma-university.webp') },
      { name: "Bhavan's School" },
      { name: 'Poddar World School' },
    ],
  },
  {
    group: 'Companies',
    names: [
      { name: 'Reliance Industries', logo: logo('reliance.webp') },
      { name: 'Bank of Baroda', logo: logo('bank-of-baroda.webp') },
      { name: 'Heubach', logo: logo('heubach.webp') },
      { name: 'IDEX India', logo: logo('idex.svg'), dark: true },
      { name: 'Celebrity Cruises, USA & Mexico', logo: logo('celebrity-cruises.svg') },
    ],
  },
  {
    group: 'Public service',
    names: [{ name: 'Vadodara Police' }, { name: 'National Academy of Indian Railways' }],
  },
]

// Gallery for the parallax grid: split into three columns in this order (3 / 3 / 3).
// The outer columns drift on scroll; the middle one stays still. CONFIRM captions with Shivani.
export const moments = [
  { src: img('moment-parul-meditation.webp'), alt: 'Hundreds of students meditating on a field at sunrise, facing a stage at Parul University', caption: 'Group meditation at Parul University' },
  { src: img('moment-classroom.webp'), alt: 'Shivani speaking to a full classroom of college students', caption: 'Session with college students' },
  { src: img('moment-rooftop-2.webp'), alt: 'Shivani speaking to participants seated around tables at a rooftop workshop', caption: 'Workshop in progress' },
  { src: img('moment-painted-hands.webp'), alt: 'Shivani laughing and holding up hands covered in red paint', caption: 'Hands-on fun during a program', position: '50% 30%' },
  { src: img('moment-satsang-hall.webp'), alt: 'Shivani dressed in white, speaking with a microphone in front of a portrait of Gurudev framed in marigolds', caption: 'Leading a session', position: '50% 75%' },
  { src: img('moment-auditorium.webp'), alt: 'Shivani on stage in an auditorium, with meditation music on the screen behind her', caption: 'Guided meditation for students' },
  { src: img('moment-rooftop-1.webp'), alt: 'Participants at an outdoor rooftop workshop following an exercise led by Shivani', caption: 'Outdoor workshop' },
  { src: img('moment-group.webp'), alt: 'Shivani with a large group of young participants after a program', caption: 'With participants after a program' },
  { src: img('moment-flower-arch.webp'), alt: 'Shivani laughing in an orange kurta and floral scarf in front of a flower arch', caption: 'All smiles', position: '50% 30%' },
]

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
