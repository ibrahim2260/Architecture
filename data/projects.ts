export interface Project {
  id: string
  slug: string
  name: string
  client: string
  location: string
  market: string
  products: string[]
  description: string
  scope: string[]
  image: string
  isPlaceholder?: boolean
}

export const projects: Project[] = [
  {
    id: 'shenendehowa-athletic',
    slug: 'shenendehowa-athletic',
    name: 'Athletic Facility — Acoustical Wall Treatment',
    client: 'Shenendehowa Central School District',
    location: 'Clifton Park, NY',
    market: 'Education',
    products: ['Sound Concepts'],
    description:
      'High-performance acoustical wall panels throughout a new athletic facility, designed to reduce reverberation and protect athletes from hazardous noise levels during competition and practice.',
    scope: [
      'Impact-resistant acoustical wall panels',
      'High-NRC treatment for gymnasium volume',
      'Durable, cleanable fabric system',
      'Color coordination with school branding',
    ],
    image: '/images/projects/shen-den-wrestling.jpg',
    isPlaceholder: false,
  },
  {
    id: 'university-lecture-hall',
    slug: 'university-lecture-hall',
    name: 'University Lecture Hall — Acoustical Systems',
    client: '[ University Client — Contact us for details ]',
    location: 'Northeast',
    market: 'Education',
    products: ['MBI', 'RealAcoustix'],
    description:
      'Comprehensive acoustical treatment for a tiered lecture hall — acoustical ceiling system, decorative wood wall panels with verified NRC ratings, and a lighting-integrated ceiling design that meets ANSI S12.60 speech intelligibility standards.',
    scope: [
      'Acoustical ceiling tile system',
      'Slotted wood wall panel absorbers',
      'Speech intelligibility design consultation',
      'Product specification and estimating support',
    ],
    image: '/images/projects/lecture-hall.jpg',
    isPlaceholder: false,
  },
  {
    id: 'commercial-exterior',
    slug: 'commercial-exterior',
    name: 'Commercial Facility — Architectural Exterior',
    client: '[ Client Project — Contact us for details ]',
    location: 'Capital Region, NY',
    market: 'Corporate / Institutional',
    products: ['GRG Technologies'],
    description:
      'Architectural exterior consultation and specification for a new commercial facility in the Capital Region. GRG exterior components integrated with stone cladding and contemporary glazing system.',
    scope: [
      'Architectural component specification',
      'Design consultation from schematic phase',
      'Value engineering on exterior envelope',
      'Shop drawing review support',
    ],
    image: '/images/projects/building-exterior.jpg',
    isPlaceholder: false,
  },
  {
    id: 'placeholder-1',
    slug: 'your-project',
    name: '[ Your Project Here ]',
    client: 'Placeholder — real project photography coming',
    location: 'Northeast',
    market: 'Various',
    products: ['MBI', 'RealAcoustix', 'GRG Technologies', 'Sound Concepts'],
    description:
      'This space is reserved for additional case study content. If you\'ve worked with Tim and Jason, contact us — we\'d love to document the project.',
    scope: [],
    image: '/images/projects/building-exterior.jpg',
    isPlaceholder: true,
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export const featuredProjects = projects.filter((p) => !p.isPlaceholder)
