export interface Service {
  id: string
  name: string
  tagline: string
  description: string
  process: ProcessStep[]
  outcomes: string[]
  whenToEngage: string
}

export interface ProcessStep {
  step: number
  label: string
  detail: string
}

export const services: Service[] = [
  {
    id: 'design-consultation',
    name: 'Design Consultation',
    tagline: 'Get the spec right before the design is locked.',
    description:
      "We come to you before the spec is written. Early-stage consultation means the right product is identified during schematic or design development — not discovered to be wrong during shop drawing review. We review your room geometries, project type, acoustical objectives, and material direction, then map those to products that fit the spec and the budget.",
    process: [
      {
        step: 1,
        label: 'Project review',
        detail: 'We review your drawings, program, and acoustical goals at any stage of design.',
      },
      {
        step: 2,
        label: 'Product alignment',
        detail:
          "We identify products across our four manufacturer lines that fit your project's acoustic targets and design intent.",
      },
      {
        step: 3,
        label: 'Specification development',
        detail:
          'We provide specification language, product data sheets, and any submittals your documents require.',
      },
      {
        step: 4,
        label: 'Ongoing support',
        detail:
          'We remain available through the construction documents phase and into the bid process.',
      },
    ],
    outcomes: [
      'Product selection grounded in performance data, not guesswork',
      'Spec language written to the product you actually intend to use',
      'Early identification of lead time or substitution risks',
      'A point of contact who knows your project',
    ],
    whenToEngage:
      'Schematic design through design development. Earlier is better — value engineering options are widest before the design is locked.',
  },
  {
    id: 'value-engineering',
    name: 'Value Engineering',
    tagline: "When the budget shifts, the specification shouldn't have to.",
    description:
      "Budget pressure during construction documents or bid phase is a reality. We help find alternate products that preserve acoustical and aesthetic intent — not just cheaper alternatives that create problems in the field. We know our manufacturers' product lines well enough to find the right trade-off, not just the cheapest one.",
    process: [
      {
        step: 1,
        label: 'Requirement analysis',
        detail:
          'We review the original spec to understand what performance parameters are non-negotiable vs. flexible.',
      },
      {
        step: 2,
        label: 'Alternate identification',
        detail:
          'We identify products within our lines that meet the critical requirements at a lower installed cost.',
      },
      {
        step: 3,
        label: 'Side-by-side comparison',
        detail:
          'We document the performance trade-offs clearly so you can make an informed decision with your client.',
      },
      {
        step: 4,
        label: 'Specification update',
        detail:
          'We provide updated spec language and all required product documentation for the accepted alternate.',
      },
    ],
    outcomes: [
      'Budget reduction without unintended performance compromises',
      'Clear documentation of any trade-offs for architect and owner review',
      'A defensible substitution — not a contractor-driven swap after bid',
      'Updated specification language and product data ready for inclusion',
    ],
    whenToEngage:
      'During design development, construction documents, or the bid phase. We can also respond to contractor value engineering proposals during construction.',
  },
  {
    id: 'project-estimating',
    name: 'Project Estimating',
    tagline: 'Accurate pricing before you commit.',
    description:
      'We pull from current manufacturer pricing to give you a reliable cost estimate for acoustical and architectural products before your project goes to bid. Whether you need a rough-order-of-magnitude for a budget conversation or a detailed quantity takeoff for a competitive bid, we work from your documents to give you a number you can present.',
    process: [
      {
        step: 1,
        label: 'Document review',
        detail:
          'We review your drawings and specifications to understand scope, quantities, and product requirements.',
      },
      {
        step: 2,
        label: 'Quantity takeoff',
        detail:
          'We perform a product-by-product quantity takeoff, confirming counts and areas against your documents.',
      },
      {
        step: 3,
        label: 'Current pricing',
        detail:
          "We apply current manufacturer pricing — not catalog lists — reflecting actual market conditions and the project's volume.",
      },
      {
        step: 4,
        label: 'Estimate delivery',
        detail:
          'We deliver a formatted estimate with line-item product pricing, ready for inclusion in your budget presentation or GC package.',
      },
    ],
    outcomes: [
      'A reliable number for budget conversations with owners',
      'Insight into where product costs are concentrated',
      'Early visibility into lead time or availability issues',
      'A basis for evaluating contractor bids at closeout',
    ],
    whenToEngage:
      'Any stage where budget clarity is needed — schematic through bid. The earlier we look at numbers, the more options you have.',
  },
  {
    id: 'acoustical-consulting',
    name: 'Acoustical Consulting',
    tagline: 'Technical depth, when the project demands it.',
    description:
      "We speak the language of the acoustician and can translate performance requirements into buildable specifications. For projects that don't have a dedicated acoustical engineer, we provide guidance on NRC targets, RT60 calculations, and treatment strategies based on room geometry and use. For projects that do have an acoustician on board, we serve as the product bridge — connecting their performance targets to specific products and spec language.",
    process: [
      {
        step: 1,
        label: 'Acoustic baseline',
        detail:
          'We review the space type, geometry, and occupant requirements to establish a performance target.',
      },
      {
        step: 2,
        label: 'Treatment strategy',
        detail:
          'We recommend an approach to surface treatment — absorption, diffusion, or a combination — that addresses the specific acoustic challenge.',
      },
      {
        step: 3,
        label: 'Product mapping',
        detail:
          'We map the treatment strategy to specific products with documented acoustic performance, ready to specify.',
      },
      {
        step: 4,
        label: 'Documentation',
        detail:
          'We provide the technical documentation your project needs — product data sheets, test reports, and specification language.',
      },
    ],
    outcomes: [
      'Performance targets grounded in product data, not assumptions',
      'A treatment approach matched to the room and the budget',
      'Technical documentation for your project manual',
      'A partner who can support RFI responses during construction',
    ],
    whenToEngage:
      'Design development through construction. Ideal for projects where acoustic performance is a design goal but a dedicated acoustical engineer is not in the budget.',
  },
]
