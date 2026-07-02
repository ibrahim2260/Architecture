export interface ProductLine {
  id: string
  slug: string
  name: string
  tagline: string
  shortDescription: string
  fullDescription: string
  category: 'acoustical' | 'decorative' | 'hybrid'
  products: ProductItem[]
  applications: string[]
  markets: string[]
  specCallout: string
  heroImage: string | null
  accentColor: string
}

export interface ProductItem {
  name: string
  description: string
  specs?: string[]
}

export const products: ProductLine[] = [
  {
    id: 'mbi',
    slug: 'mbi',
    name: 'MBI',
    tagline: 'Acoustical Systems for Commercial Spaces',
    shortDescription:
      'Acoustical ceiling and wall systems engineered for commercial environments where sound management directly affects occupant performance and comfort.',
    fullDescription:
      'MBI manufactures a comprehensive range of acoustical systems for commercial spaces — from open-plan offices to healthcare corridors to hospitality environments. Their products are engineered to meet specific NRC (Noise Reduction Coefficient) and CAC (Ceiling Attenuation Class) targets without sacrificing the visual quality that architects and designers expect. Working with MBI means access to both standard and custom configurations that align with your project\'s acoustic budget and aesthetic direction.',
    category: 'acoustical',
    products: [
      {
        name: 'Acoustical Ceiling Systems',
        description:
          'Standard and custom ceiling tile configurations with documented NRC and CAC ratings for specification confidence.',
        specs: ['NRC ratings up to 0.95', 'CAC ratings 35–50+', 'Custom panel sizes available'],
      },
      {
        name: 'Commercial Wall Systems',
        description:
          'Fabric-wrapped and hard-surface wall panels designed for noise control in corporate, healthcare, and institutional environments.',
        specs: ['Class A fire rating', 'Custom fabric selections', 'Standard and custom sizes'],
      },
      {
        name: 'Specialty Acoustical Products',
        description:
          'Products for unique acoustic challenges — baffles, clouds, and floating ceiling elements that address reverberation in high-volume spaces.',
      },
    ],
    applications: [
      'Open-plan offices',
      'Healthcare corridors and patient rooms',
      'Conference rooms',
      'Hotel lobbies and meeting spaces',
      'Retail environments',
      'Educational common areas',
    ],
    markets: ['corporate', 'healthcare', 'education', 'hospitality'],
    specCallout:
      'MBI products ship with complete specification data — NRC, CAC, STC ratings, fire classifications, and installation guides — ready to drop into your project manual.',
    heroImage: '/images/projects/mbi-acoustic-ceiling.jpg',
    accentColor: '#4A6741',
  },
  {
    id: 'realacoustix',
    slug: 'realacoustix',
    name: 'RealAcoustix',
    tagline: 'Precision Acoustical Treatment Products',
    shortDescription:
      'Diffusers, absorbers, bass traps, and decorative wood panels engineered for spaces where acoustical performance and visual quality must coexist.',
    fullDescription:
      "RealAcoustix products address the full acoustical treatment toolkit — from broadband absorption to bass frequency control to sound diffusion. Their portfolio includes everything from high-NRC fabric panel absorbers to mathematically-designed diffusers and real-wood absorption panels that perform acoustically while serving as architectural design elements. For spaces where both the acoustician's performance targets and the designer's visual intent matter, RealAcoustix offers solutions that don't force a trade-off between the two.",
    category: 'acoustical',
    products: [
      {
        name: 'Diffusers & Sound Re-Directors',
        description:
          'Mathematically-designed diffuser panels that scatter reflections and eliminate flutter echo without the deadening effect of pure absorption.',
        specs: [
          'QRD and RPG-style configurations',
          'Wood and composite substrates',
          'Custom sizing available',
        ],
      },
      {
        name: 'Bass Traps',
        description:
          'Low-frequency absorbers designed to control problematic bass buildup in corners and room boundaries.',
        specs: [
          'Effective from 80Hz',
          'Corner-mount and broadband configurations',
          'Architecturally integrated options',
        ],
      },
      {
        name: 'Wood Absorption Panels',
        description:
          'Slotted and perforated wood panels that achieve high NRC ratings while presenting as finished architectural surfaces.',
        specs: [
          'Real wood veneers',
          'NRC ratings to 0.80+',
          'Custom veneer species available',
        ],
      },
      {
        name: 'Fabric Panel Absorbers',
        description:
          'High-NRC fabric-wrapped panels in custom shapes, sizes, and fabric options for ceiling and wall applications.',
        specs: [
          'NRC ratings to 1.00',
          'Class A fire rating',
          'Unlimited fabric selections',
          'Standard and custom shapes',
        ],
      },
    ],
    applications: [
      'Recording and broadcast studios',
      'Performing arts spaces',
      'Houses of worship',
      'Conference centers',
      'Corporate boardrooms',
      'Classroom and lecture hall acoustics',
    ],
    markets: ['performingarts', 'education', 'corporate', 'worship'],
    specCallout:
      'RealAcoustix products are designed to be specified together — diffusion and absorption work as a system, and we can help you determine the right ratio for your room\'s geometry and use.',
    heroImage: '/images/projects/lecture-hall.jpg',
    accentColor: '#6B5A3E',
  },
  {
    id: 'grg-technologies',
    slug: 'grg-technologies',
    name: 'GRG Technologies',
    tagline: 'Decorative Architectural Components at Any Scale',
    shortDescription:
      'Glass Reinforced Gypsum (GRG), GFRC, and FRP column covers and decorative building components for commercial, institutional, and high-end residential projects.',
    fullDescription:
      'GRG Technologies manufactures decorative architectural components — column covers, cornices, capitals, domes, medallions, and custom casting — using Glass Reinforced Gypsum (GRG), Glass Fiber Reinforced Concrete (GFRC), and Fiberglass Reinforced Plastic (FRP). Their products deliver the visual richness of traditional plasterwork and stone at a fraction of the weight, lead time, and cost. GRG Technologies works directly with architects on custom profiles, ensuring that decorative elements that define a building\'s character are built to spec, not approximated from a catalog.',
    category: 'decorative',
    products: [
      {
        name: 'GRG Column Covers',
        description:
          'Glass Reinforced Gypsum column covers in round, square, and custom profiles — lighter than plaster, more durable than drywall.',
        specs: [
          'Round, square, and custom profiles',
          'Standard and custom diameters',
          'Interior applications',
          'Paintable surface',
        ],
      },
      {
        name: 'GFRC Components',
        description:
          'Glass Fiber Reinforced Concrete architectural components for exterior and high-moisture interior applications.',
        specs: ['Exterior-rated', 'Custom profiles available', 'Lightweight vs. precast concrete'],
      },
      {
        name: 'FRP Decorative Elements',
        description:
          'Fiberglass Reinforced Plastic components for high-durability applications — ideal for environments that demand impact and moisture resistance.',
        specs: ['Interior and exterior rated', 'High-impact resistance', 'Moisture-resistant'],
      },
      {
        name: 'Custom Castings',
        description:
          'Any profile, any scale — from cornice and trim details to large architectural features. Working from architect drawings or field measurements.',
      },
    ],
    applications: [
      'Hotel lobbies and ballrooms',
      'Institutional buildings',
      'Historic renovations',
      'Houses of worship',
      'Performing arts facilities',
      'High-end commercial and residential lobbies',
    ],
    markets: ['hospitality', 'government', 'performingarts', 'healthcare'],
    specCallout:
      'GRG Technologies submits shop drawings for approval before fabrication. Custom profiles are priced from architect drawings — bring your details to the conversation early for the best lead-time outcome.',
    heroImage: '/images/projects/grg-architectural.jpg',
    accentColor: '#3D5A6B',
  },
  {
    id: 'sound-concepts',
    slug: 'sound-concepts',
    name: 'Sound Concepts',
    tagline: 'High-Performance Acoustical Panels',
    shortDescription:
      'Performance-grade acoustical panels engineered for spaces that demand precise sound control and a finished architectural appearance.',
    fullDescription:
      "Sound Concepts manufactures high-performance acoustical panels where technical performance and design flexibility cannot be compromised. Their products are specified when a project's acoustical engineer has defined exact performance targets — speech intelligibility scores, RT60 targets, background noise criteria — and the wall and ceiling treatment must actually hit those numbers. Sound Concepts panels are available in a full range of standard configurations and custom options, with independent laboratory test data to back every specification.",
    category: 'acoustical',
    products: [
      {
        name: 'High-NRC Acoustical Panels',
        description:
          'Fabric-wrapped panels with verified NRC ratings for environments where acoustic performance is non-negotiable.',
        specs: ['NRC to 1.00', 'Class A fire rated', 'Independent lab tested'],
      },
      {
        name: 'Impact-Resistant Panels',
        description:
          'Acoustical wall panels engineered for high-traffic environments — schools, athletic facilities, healthcare corridors — where durability matches performance.',
        specs: ['Impact-resistant facing', 'Cleanable surface options', 'High NRC retained'],
      },
      {
        name: 'Specialty Performance Systems',
        description:
          'Systems designed for specific acoustic environments: broadcast, courtroom, conference, and clinical spaces with defined speech intelligibility requirements.',
      },
    ],
    applications: [
      'Schools and university athletic facilities',
      'Broadcast and production studios',
      'Courtrooms and legal spaces',
      'Clinical and healthcare environments',
      'Corporate conference rooms',
      'Government facilities',
    ],
    markets: ['education', 'government', 'healthcare', 'corporate'],
    specCallout:
      'Every Sound Concepts product ships with independent laboratory acoustical test reports. We can cross-reference performance data to confirm a product meets your project\'s acoustical design criteria before you spec it.',
    heroImage: '/images/projects/shen-den-wrestling.jpg',
    accentColor: '#2D4A5A',
  },
]

export function getProduct(slug: string): ProductLine | undefined {
  return products.find((p) => p.slug === slug)
}
