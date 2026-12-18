export const PRODUCTION_STATS = [
  { label: 'Industry Experience', value: '12+ Years', code: '01' },
  { label: 'Monthly Production', value: '100,000 Garments', code: '02' },
  { label: 'Apparel Categories', value: '10+', code: '03' },
  { label: 'Commercial Buyers', value: '150+', code: '04' },
  { label: 'Production Lines', value: '15', code: '05' },
];

export const SERVICE_GROUPS = [
  {
    id: 'concept-to-sourcing',
    eyebrow: '01 — Concept & Materials',
    image: '/images/srv-design-sourcing.webp',
    alt: 'Fashion design sketches, measurement charts and material planning workspace',
    caption: 'Technical sketch evaluation & fabric/trim curation',
    services: [
      {
        name: 'Design and Product Development',
        description:
          'Transform garment concepts, reference designs and technical requirements into structured development plans.',
      },
      {
        name: 'Fabric and Trim Sourcing',
        description:
          'Demonstrate the selection of suitable fabrics, buttons, zippers, labels and garment accessories.',
      },
    ],
  },
  {
    id: 'pattern-to-grading',
    eyebrow: '02 — Patterns, Prototypes & Fit',
    image: '/images/srv-pattern-sampling.webp',
    alt: 'Tailor fitting a structured garment prototype on a dress form mannequin',
    caption: 'Pattern construction, garment fitting & multi-size grading',
    services: [
      {
        name: 'Pattern Making',
        description:
          'Illustrate the preparation of garment patterns according to intended design and fit requirements.',
      },
      {
        name: 'Sampling and Prototyping',
        description:
          'Show how sample garments can be developed for evaluating construction, appearance and fit before production.',
      },
      {
        name: 'Size Grading',
        description:
          'Demonstrate the adaptation of garment patterns across an agreed size range.',
      },
    ],
  },
  {
    id: 'cutting-to-assembly',
    eyebrow: '03 — Cutting & Precision Assembly',
    image: '/images/srv-cutting-stitching.webp',
    alt: 'Organised fabric cutting table and pattern cutting workflow in apparel workshop',
    caption: 'Structured fabric spreading, cutting & line assembly',
    services: [
      {
        name: 'Fabric Cutting',
        description:
          'Show professionally organised cutting processes based on garment patterns and material requirements.',
      },
      {
        name: 'Garment Stitching',
        description:
          'Illustrate apparel assembly using appropriate sewing machinery and construction techniques.',
      },
    ],
  },
  {
    id: 'branding-and-finishing',
    eyebrow: '04 — Branding, Finishing & Presentation',
    image: '/images/srv-print-embroidery.webp',
    alt: 'Apparel screen printing workshop applying custom graphics to garments',
    caption: 'Custom graphic printing, embroidery, steam pressing & dispatch packing',
    services: [
      {
        name: 'Printing and Embroidery',
        description:
          'Present custom branding, garment graphics, embroidery and decorative finishing possibilities.',
      },
      {
        name: 'Finishing and Pressing',
        description:
          'Demonstrate garment finishing, pressing and presentation preparation.',
      },
      {
        name: 'Labelling and Packaging',
        description:
          'Show brand-specific labels, hang tags, folding and commercial packaging concepts.',
      },
    ],
  },
];

export const DEVELOPMENT_WORKFLOW = [
  {
    stage: 'Stage 1',
    title: 'Design Brief',
    description:
      'Review the intended clothing design, fit, audience and brand requirements.',
    image: '/images/flow-1-brief.webp',
    alt: 'Apparel design tools, technical specifications and atelier reference materials',
  },
  {
    stage: 'Stage 2',
    title: 'Material Selection',
    description:
      'Identify suitable fabric, trims, colours and construction requirements.',
    image: '/images/flow-2-materials.webp',
    alt: 'Curated textile and fabric textures prepared for garment selection',
  },
  {
    stage: 'Stage 3',
    title: 'Pattern Development',
    description:
      'Prepare garment pattern concepts and dimensional specifications.',
    image: '/images/flow-3-pattern.webp',
    alt: 'Flat lay of garment sewing patterns, rulers and pattern-making templates',
  },
  {
    stage: 'Stage 4',
    title: 'Sampling',
    description:
      'Develop sample garments for reviewing fit, appearance and construction.',
    image: '/images/flow-4-sample.webp',
    alt: 'Garment sample fitted on a studio dress form with measuring tape',
  },
  {
    stage: 'Stage 5',
    title: 'Production Preparation',
    description:
      'Organise approved design information, materials and production planning.',
    image: '/images/flow-5-prep.webp',
    alt: 'Organised fabric rolls and production materials staged before cutting',
  },
  {
    stage: 'Stage 6',
    title: 'Cutting and Sewing',
    description:
      'Demonstrate controlled cutting and garment assembly processes.',
    image: '/images/flow-6-sewing.webp',
    alt: 'Garment assembly operators working along an organised sewing production line',
  },
  {
    stage: 'Stage 7',
    title: 'Quality and Finishing',
    description:
      'Review garment measurements, stitching, appearance and final finishing.',
    image: '/images/flow-7-inspection.webp',
    alt: 'Detailed garment measurement and finishing inspection on workshop table',
  },
  {
    stage: 'Stage 8',
    title: 'Packaging and Dispatch',
    description:
      'Prepare finished garments for organised packaging and commercial delivery.',
    image: '/images/flow-8-packaging.webp',
    alt: 'Finished garments neatly folded and packed in export cartons for dispatch',
  },
];

export const INFRASTRUCTURE_DEPARTMENTS = [
  {
    id: 'sample-studio',
    code: 'DEPT 01',
    name: 'Sample Development Studio',
    description:
      'A dedicated conceptual area for garment pattern development and sample preparation.',
    image: '/images/infra-studio.webp',
    alt: 'Apparel pattern maker and sample development studio table',
  },
  {
    id: 'cutting-dept',
    code: 'DEPT 02',
    name: 'Cutting Department',
    description: 'Organised cutting tables and material preparation workflows.',
    image: '/images/infra-cutting.webp',
    alt: 'Structured garment cutting table and fabric layering preparation',
  },
  {
    id: 'sewing-lines',
    code: 'DEPT 03',
    name: 'Sewing Production Lines',
    description:
      'Modern industrial sewing machines and structured assembly processes.',
    image: '/images/infra-sewing.webp',
    alt: 'Row of industrial sewing machines inside a modern garment manufacturing facility',
  },
  {
    id: 'printing-embroidery',
    code: 'DEPT 04',
    name: 'Printing and Embroidery',
    description:
      'Garment branding and design application equipment.',
    image: '/images/infra-embroidery.webp',
    alt: 'Detailed textile embroidery craftsmanship and thread work',
  },
  {
    id: 'finishing-dept',
    code: 'DEPT 05',
    name: 'Finishing Department',
    description:
      'Pressing, thread trimming, appearance review and garment preparation.',
    image: '/images/infra-finishing.webp',
    alt: 'Garment steam pressing and presentation preparation station',
  },
  {
    id: 'packing-dispatch',
    code: 'DEPT 06',
    name: 'Packing and Dispatch',
    description:
      'Organised garment folding, packaging, sorting and dispatch preparation.',
    image: '/images/infra-packing.webp',
    alt: 'Neatly folded garments packed inside commercial shipping boxes',
  },
];

export const PRIVATE_LABEL_SOLUTIONS = [
  'Custom garment design',
  'Fabric and colour selection',
  'Custom sizing',
  'Neck label development',
  'Woven label concepts',
  'Printed brand graphics',
  'Custom embroidery',
  'Branded hang tags',
  'Garment packaging',
  'Collection development',
  'Production planning',
];

export const QUALITY_PARAMETERS = [
  {
    parameter: 'Fabric Appearance',
    purpose: 'Review surface condition and visible irregularities',
    checkpoint: 'Pre-Cut & In-Line',
  },
  {
    parameter: 'Garment Measurements',
    purpose: 'Compare dimensions against agreed specifications',
    checkpoint: 'Spec Tolerance Audit',
  },
  {
    parameter: 'Stitch Consistency',
    purpose: 'Evaluate sewing and seam appearance',
    checkpoint: 'SPI & Tension Review',
  },
  {
    parameter: 'Seam Construction',
    purpose: 'Assess the intended garment assembly',
    checkpoint: 'Stress-Point Check',
  },
  {
    parameter: 'Colour Consistency',
    purpose: 'Review shade variation',
    checkpoint: 'Panel & Lot Matching',
  },
  {
    parameter: 'Print and Embroidery',
    purpose: 'Evaluate placement and appearance',
    checkpoint: 'Registration Audit',
  },
  {
    parameter: 'Accessories and Trims',
    purpose: 'Review buttons, zippers and labels',
    checkpoint: 'Attachment Security',
  },
  {
    parameter: 'Final Finishing',
    purpose: 'Check presentation and finishing',
    checkpoint: 'Pressing & Thread Trim',
  },
  {
    parameter: 'Packaging',
    purpose: 'Review folding and packaging consistency',
    checkpoint: 'Pre-Dispatch Verification',
  },
];

export const SUSTAINABILITY_PRIORITIES = [
  'Efficient fabric utilisation',
  'Cutting waste reduction',
  'Responsible material sourcing considerations',
  'Workplace wellbeing',
  'Production planning efficiency',
  'Durable garment construction',
  'Practical packaging choices',
  'Resource-conscious manufacturing',
];

export const INDUSTRIES_SERVED = [
  {
    id: 'emerging-startups',
    title: 'Emerging Fashion Startups',
    description:
      'Garment development concepts suitable for businesses preparing their first apparel collection.',
    image: '/images/ind-startups.webp',
    alt: 'Pattern templates and measuring tape for emerging clothing startups',
  },
  {
    id: 'established-brands',
    title: 'Established Clothing Brands',
    description:
      'Flexible apparel production approaches for expanding existing product ranges.',
    image: '/images/ind-brands.webp',
    alt: 'Curated clothing rack showcasing seasonal apparel ranges',
  },
  {
    id: 'retail-ecommerce',
    title: 'Retail and E-Commerce Businesses',
    description:
      'Garment assortment concepts across practical commercial clothing categories.',
    image: '/images/ind-retail.webp',
    alt: 'Neatly folded garment stacks prepared for retail and e-commerce distribution',
  },
  {
    id: 'corporate-institutional',
    title: 'Corporate and Institutional Buyers',
    description: 'Professional uniform and branded apparel solutions.',
    image: '/images/ind-corporate.webp',
    alt: 'Tailored corporate shirt and professional institutional apparel',
  },
  {
    id: 'wholesale-distribution',
    title: 'Wholesale and Distribution Businesses',
    description:
      'Bulk apparel manufacturing concepts for commercial distribution requirements.',
    image: '/images/ind-wholesale.webp',
    alt: 'Bulk stacked apparel inventory folded for commercial wholesale supply',
  },
  {
    id: 'international-buyers',
    title: 'International Apparel Buyers',
    description:
      'Illustrative manufacturing and packaging coordination for international sourcing requirements.',
    image: '/images/ind-international.webp',
    alt: 'Apparel production line coordinated for international export buyers',
  },
];

export const WHY_CHOOSE_ADVANTAGES = [
  {
    number: '01',
    title: 'End-to-End Product Development',
    description:
      'A structured approach connecting garment design, sampling and manufacturing.',
  },
  {
    number: '02',
    title: 'Flexible Apparel Customisation',
    description:
      'Fabric, fit, colour, construction and branding options for diverse clothing concepts.',
  },
  {
    number: '03',
    title: 'Quality-Focused Construction',
    description:
      'Attention to garment measurements, stitching and finishing.',
  },
  {
    number: '04',
    title: 'Commercial Production Planning',
    description:
      'An organised approach to volume-based apparel requirements.',
  },
  {
    number: '05',
    title: 'Private-Label Expertise',
    description:
      'Brand-specific garment development and presentation concepts.',
  },
  {
    number: '06',
    title: 'Long-Term Business Focus',
    description:
      'A professional approach to communication and repeat production requirements.',
  },
];

export const LOOKBOOK_ITEMS = [
  {
    id: 'look-01',
    category: "Men's Casualwear",
    caption: "Premium men's casualwear — structured collar & relaxed shirting",
    image: '/images/look-mens.webp',
    alt: "Premium men's casual shirt tailored for modern everyday collections",
    layout: 'portrait',
  },
  {
    id: 'look-02',
    category: "Women's Apparel",
    caption: "Contemporary women's clothing — balanced drape and tonal tailoring",
    image: '/images/look-womens.webp',
    alt: "Contemporary women's apparel photographed in warm natural editorial light",
    layout: 'landscape',
  },
  {
    id: 'look-03',
    category: 'Kidswear',
    caption: "Children's everyday apparel — soft-touch combed cotton essentials",
    image: '/images/look-kids.webp',
    alt: "Children's everyday cotton apparel constructed for comfort",
    layout: 'portrait',
  },
  {
    id: 'look-04',
    category: 'Polo Collection',
    caption: 'Classic polo shirts — 220 GSM cotton piqué and structured placket',
    image: '/images/look-polo.webp',
    alt: 'Classic piqué polo shirt with clean collar construction',
    layout: 'square',
  },
  {
    id: 'look-05',
    category: 'Streetwear',
    caption: 'Oversized streetwear — drop-shoulder jersey with heavyweight rib',
    image: '/images/look-streetwear.webp',
    alt: 'Oversized streetwear tee styled in neutral studio setting',
    layout: 'portrait',
  },
  {
    id: 'look-06',
    category: 'Sportswear',
    caption: 'Functional sportswear — breathable activewear built for movement',
    image: '/images/look-sportswear.webp',
    alt: 'Functional sportswear activewear collection in training motion',
    layout: 'landscape',
  },
  {
    id: 'look-07',
    category: 'Corporate Uniforms',
    caption: 'Corporate uniforms — coordinated institutional shirts and workwear',
    image: '/images/look-uniforms.webp',
    alt: 'Coordinated corporate uniform shirting for institutional teams',
    layout: 'square',
  },
  {
    id: 'look-08',
    category: 'Essential Knits',
    caption: 'Folded premium T-shirts — consistent colourways and clean pressing',
    image: '/images/look-folded.webp',
    alt: 'Neatly folded stack of essential combed cotton T-shirts',
    layout: 'landscape',
  },
  {
    id: 'look-09',
    category: 'Fleece & Layering',
    caption: 'Hoodie collection — heavyweight brushed fleece in varied tones',
    image: '/images/look-hoodies.webp',
    alt: 'Collection of fleece hoodies arranged on studio hangers',
    layout: 'portrait',
  },
  {
    id: 'look-10',
    category: 'Tailoring & Seams',
    caption: 'Detailed garment stitching — precision seam measurement & alignment',
    image: '/images/look-stitching.webp',
    alt: 'Tailor inspecting garment measurements and stitching precision',
    layout: 'square',
  },
  {
    id: 'look-11',
    category: 'Decoration & Branding',
    caption: 'Custom embroidery & print — workshop-applied garment graphics',
    image: '/images/look-embroidery.webp',
    alt: 'Artisans executing custom garment printing and graphic application',
    layout: 'landscape',
  },
  {
    id: 'look-12',
    category: 'Labels & Presentation',
    caption: 'Branded fabric labels and packaging — hangers, tags and finishing',
    image: '/images/look-labels.webp',
    alt: 'Minimalist wooden hangers and private-label garment finishing details',
    layout: 'portrait',
  },
];
