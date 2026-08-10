/**
 * Single source of truth for every text / image on the site.
 * Content comes from Ibikunle_Damilola_CV_final.pdf — edit here.
 */

export const identity = {
  name: 'Damilola',
  fullName: 'Ibikunle Damilola Elizabeth',
  short: 'Damilola Elizabeth',
  role: 'Customer Service • English Language Support',
  tagline: 'Business Administration Graduate',
  email: 'Ibikunledamilola747@gmail.com',
  phoneNG: '+234 802 646 9251',
  phoneBJ: '01 93 89 87 98',
  linkedin: 'https://www.linkedin.com/in/ibikunle-damilola-764b12368/',
  location: 'Akpakpa, Cotonou — Benin Republic',
  locationShort: 'Cotonou, Benin',
}

export const images = {
  /* full frames — used inside the coloured bands */
  pink: '/images/portrait-pink.png',
  black: '/images/portrait-black.png',
  /* studio backdrop removed — used on the dark ground (hero, about)
     regenerate with:  node scripts/cutout.mjs  */
  pinkCut: '/images/portrait-pink-cut.png',
  blackCut: '/images/portrait-black-cut.png',
}

export const hero = {
  word: 'PORTFOLIO',
  eyebrow: 'Professional Profile',
}

export const nav = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'What I do' },
  { id: 'contact', label: 'Contact' },
]

export const toc = [
  [
    { id: 'introduction', label: 'Introduction' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],
  [
    { id: 'about', label: 'About me' },
    { id: 'skills', label: 'Personal skill' },
    { id: 'services', label: 'What I do' },
    { id: 'thank-you', label: 'Thank you' },
  ],
]

export const intro = `Hi! I am Damilola — a Business Administration graduate who works where people and service meet. I support learners in building real confidence in English, and I help customers get clear answers fast. Communication, patience and attention to detail are the tools I bring to every conversation, whether it is a tutoring session, a banking enquiry or a sales follow-up.`

export const skills = [
  'English Language Support',
  'Tutoring & Mentoring',
  'Communication Skills',
  'Customer Service',
  'Complaint Resolution',
  'Problem Solving',
  'Teamwork & Collaboration',
  'Time Management',
  'Attention to Detail',
  'Customer Relationship Mgmt',
  'Sales & Client Relations',
  'Patience & Adaptability',
]

export const about = {
  note: 'Twelve strengths, one constant — people leave the conversation better than they arrived.',
  paragraph: `Customer-focused and results-driven, I have built my experience across customer service, sales and English language support. I am skilled at helping learners improve their English communication, handling customer enquiries, resolving complaints and building strong relationships. I am passionate about teaching and supporting others, and I thrive in fast-paced environments while keeping a high standard of professionalism.`,
  principles: [
    'Listen first — the real question is rarely the first one asked',
    'Patience turns a nervous speaker into a confident one',
    'A complaint handled well earns more trust than no complaint at all',
    'Follow up. Every time.',
  ],
}

export const education = [
  {
    date: '2026',
    title: 'B.Sc. Business Administration',
    desc: 'Estam University — Cotonou, Benin Republic',
  },
  {
    date: '2023',
    title: 'Ordinary National Diploma (OND)',
    desc: 'Osun State Polytechnic — Iree, Osun State, Nigeria',
  },
]

export const experience = [
  {
    date: '2025',
    title: 'English Tutor & Student Support — EPITECH',
    desc: 'Helped students improve speaking, reading, writing and comprehension through one-on-one and group sessions, building confidence with conversation practice and constructive feedback on grammar, vocabulary and pronunciation.',
  },
  {
    date: '2024',
    title: 'Customer Service Representative — Guaranty Trust Bank (GTBank)',
    desc: 'Answered customer enquiries on banking products and services, resolved complaints professionally, handled account-related requests and kept satisfaction high while staying compliant with banking policy.',
  },
  {
    date: '2021 — 2022',
    title: 'Sales Representative — Infinite Wave Nigeria Limited',
    desc: 'Promoted and sold products and services, identified customer needs, met sales targets and followed up on leads to improve customer acquisition and retention.',
  },
]

/* the mockup's "project portfolio" grid, repurposed as services */
export const filters = [
  { id: 'all', label: 'All' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'support', label: 'Customer care' },
  { id: 'sales', label: 'Sales' },
]

export const services = [
  {
    id: 1,
    title: 'One-on-one English tutoring',
    tag: 'Teaching',
    category: 'teaching',
    meta: 'EPITECH',
    desc: 'Sessions tailored to each learner’s level — speaking, reading, writing and comprehension.',
  },
  {
    id: 2,
    title: 'Group support sessions',
    tag: 'Teaching',
    category: 'teaching',
    meta: 'EPITECH',
    desc: 'Structured group practice that keeps mixed-level learners moving forward together.',
  },
  {
    id: 3,
    title: 'Spoken confidence coaching',
    tag: 'Teaching',
    category: 'teaching',
    meta: 'Conversation practice',
    desc: 'Conversation drills and constructive feedback until speaking stops feeling risky.',
  },
  {
    id: 4,
    title: 'Customer enquiries & product info',
    tag: 'Customer care',
    category: 'support',
    meta: 'GTBank',
    desc: 'Accurate answers on products, services and account requests — first time, every time.',
  },
  {
    id: 5,
    title: 'Complaint resolution',
    tag: 'Customer care',
    category: 'support',
    meta: 'GTBank',
    desc: 'Calm, professional handling of concerns, from first contact through to a closed loop.',
  },
  {
    id: 6,
    title: 'Sales & client relations',
    tag: 'Sales',
    category: 'sales',
    meta: 'Infinite Wave Nigeria',
    desc: 'Needs-led selling, relationship building and follow-up that turns leads into repeat clients.',
  },
]

export const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ibikunle-damilola-764b12368/',
  },
  { label: 'Email', href: 'mailto:Ibikunledamilola747@gmail.com' },
]

export const marqueeWords = [
  'English Support',
  'Customer Service',
  'Tutoring',
  'Sales',
  'Problem Solving',
  'Communication',
]
