export interface Market {
  id: string
  slug: string
  name: string
  shortName: string
  description: string
  challenge: string
  solution: string
  relevantProducts: string[]
  projectTypes: string[]
  icon: string
}

export const markets: Market[] = [
  {
    id: 'healthcare',
    slug: 'healthcare',
    name: 'Healthcare',
    shortName: 'Healthcare',
    description:
      'Hospitals, medical office buildings, and clinical environments where acoustic privacy, infection control, and compliance drive product selection.',
    challenge:
      'Speech privacy between patient rooms and corridors, HIPAA compliance considerations, cleanable surfaces that maintain acoustic performance, and the acoustic demands of imaging suites and procedure rooms.',
    solution:
      'High-CAC ceiling systems for corridor-to-room isolation, cleanable fabric panels, impact-resistant wall systems, and specification support for compliance documentation.',
    relevantProducts: ['mbi', 'sound-concepts'],
    projectTypes: [
      'Hospital patient towers',
      'Medical office buildings',
      'Imaging and procedure suites',
      'Clinical waiting areas',
      'Administrative spaces',
    ],
    icon: 'healthcare',
  },
  {
    id: 'education',
    slug: 'education',
    name: 'Education',
    shortName: 'Education',
    description:
      'K–12 schools, universities, and training facilities where speech intelligibility directly affects learning outcomes.',
    challenge:
      'Classroom reverberation times must meet ANSI S12.60 standards for speech intelligibility. Athletic facilities require impact-resistant treatment. Common areas demand durable, high-performance systems.',
    solution:
      'Tested NRC/RT60 solutions for classroom compliance, impact-resistant panels for gymnasiums and corridors, decorative diffusers for auditoriums, and GRG column covers for institutional lobbies.',
    relevantProducts: ['mbi', 'realacoustix', 'sound-concepts'],
    projectTypes: [
      'K–12 classrooms',
      'University lecture halls',
      'School gymnasiums and athletic facilities',
      'Performing arts centers',
      'Libraries and commons areas',
    ],
    icon: 'education',
  },
  {
    id: 'corporate',
    slug: 'corporate',
    name: 'Corporate & Office',
    shortName: 'Corporate',
    description:
      'Open-plan offices, corporate headquarters, and conference environments where acoustic comfort and visual quality define the work experience.',
    challenge:
      'Open-plan acoustics demand a careful balance of absorption (for noise control) and diffusion (to avoid the acoustically dead feeling). Conference rooms need high-performance systems that support video calls and in-room communication equally.',
    solution:
      'Full suite of ceiling and wall products from MBI for open-plan noise control, RealAcoustix diffuser and absorber combinations for conference rooms, and GRG decorative elements for reception and lobby spaces.',
    relevantProducts: ['mbi', 'realacoustix', 'grg-technologies'],
    projectTypes: [
      'Open-plan headquarters',
      'Executive floors and boardrooms',
      'Corporate conference centers',
      'Reception and lobby spaces',
      'Collaborative work areas',
    ],
    icon: 'corporate',
  },
  {
    id: 'hospitality',
    slug: 'hospitality',
    name: 'Hospitality',
    shortName: 'Hospitality',
    description:
      'Hotels, restaurants, and event venues where acoustics set the atmosphere and decorative components are as important as acoustic performance.',
    challenge:
      'Guest rooms need high STC/CAC ratings for noise isolation. Restaurants and bars need controlled reverberation without the clinical look of a traditional acoustic treatment. Ballrooms and event spaces need flexibility and impact resistance.',
    solution:
      'GRG Technologies column covers and custom decorative elements for high-end hotel lobbies, MBI acoustical systems for guest room corridors, RealAcoustix premium panels for restaurant acoustics, and custom GRG for signature architectural features.',
    relevantProducts: ['grg-technologies', 'mbi', 'realacoustix'],
    projectTypes: [
      'Hotel lobbies and ballrooms',
      'Restaurant and bar dining rooms',
      'Event and convention centers',
      'Resort and spa facilities',
      'Casino environments',
    ],
    icon: 'hospitality',
  },
  {
    id: 'performing-arts',
    slug: 'performing-arts',
    name: 'Performing Arts & Worship',
    shortName: 'Performing Arts',
    description:
      'Concert halls, theaters, houses of worship, and recording studios where acoustics are the architecture — not an afterthought.',
    challenge:
      "Performance spaces have defined acoustic signatures that must be achieved precisely. Houses of worship balance intelligibility for spoken word with richness for music. Recording studios have specific RT60 targets and frequency-specific treatment requirements.",
    solution:
      'RealAcoustix diffusers and absorbers to shape room response, Sound Concepts high-performance panels for broadcast and recording, GRG Technologies decorative elements for theater interiors, and full consultation from design phase through construction.',
    relevantProducts: ['realacoustix', 'sound-concepts', 'grg-technologies'],
    projectTypes: [
      'Concert halls and performance venues',
      'Houses of worship',
      'Recording and broadcast studios',
      'Black box and repertory theaters',
      'University recital and rehearsal halls',
    ],
    icon: 'performingarts',
  },
  {
    id: 'government',
    slug: 'government',
    name: 'Government & Institutional',
    shortName: 'Government',
    description:
      'Courthouses, municipal buildings, military facilities, and civic spaces where specification compliance, durability, and long-term performance are non-negotiable.',
    challenge:
      'Government projects demand product documentation, competitive pricing, and compliance with specific federal and state specifications. Courtrooms have strict speech intelligibility requirements. High-traffic areas need impact-resistant products.',
    solution:
      'Sound Concepts high-performance panels with complete test documentation, MBI ceiling systems with GSA-approved configurations, GRG Technologies decorative elements for courthouse lobbies and civic architecture.',
    relevantProducts: ['sound-concepts', 'mbi', 'grg-technologies'],
    projectTypes: [
      'Federal and state courthouses',
      'Municipal office buildings',
      'Military facilities',
      'Public libraries',
      'Transit and civic facilities',
    ],
    icon: 'government',
  },
]

export function getMarket(slug: string): Market | undefined {
  return markets.find((m) => m.slug === slug)
}

const marketLabels: Record<string, string> = {
  healthcare: 'Healthcare',
  education: 'Education',
  corporate: 'Corporate',
  hospitality: 'Hospitality',
  performingarts: 'Performing Arts',
  worship: 'Worship',
  government: 'Government',
}

export function marketLabel(slug: string): string {
  return marketLabels[slug] ?? slug.charAt(0).toUpperCase() + slug.slice(1)
}
