import type {
  SiteSettings,
  HeroContent,
  Category,
  Product,
  Fabric,
  PortfolioProject,
  Testimonial,
  HowStep,
  Counter,
} from './types';

// Placeholder imagery (Unsplash). The admin panel replaces these with
// Cloudinary uploads; cldUrl() passes external URLs through untouched.
const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const settings: SiteSettings = {
  brandName: 'VELVO',
  tagline: 'Sofas crafted for the way you live.',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 90000 00000',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '919000000000',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@velvo.example',
  address: 'VELVO Atelier, Plot 24, Furniture Hub Road, Bengaluru 560099',
  mapLink: 'https://maps.google.com/?q=Bengaluru',
  workingHours: 'Mon–Sat, 10am – 7pm',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
  announcement: 'Now crafting made-to-order sofas directly for homes across India.',
  footerText: 'Made to order, made to last — handcrafted in India.',
};

export const hero: HeroContent = {
  slides: [
    { id: 'h1', type: 'image', src: img('1555041469-a586c61ea9bc', 1920), alt: 'Beige modular sofa in a sunlit room' },
    { id: 'h2', type: 'image', src: img('1567016432779-094069958ea5', 1920), alt: 'Elegant living room with a curved sofa' },
    { id: 'h3', type: 'image', src: img('1618220179428-22790b461013', 1920), alt: 'Minimal interior with a taupe sofa' },
  ],
  headline: 'Sofas crafted for the way you live.',
  subtext:
    'From our atelier to your home — made-to-order luxury sofas in the fabric, size and theme you choose.',
  primaryCta: { label: 'Explore Collections', href: '/collections' },
  secondaryCta: { label: 'Design Your Sofa', href: '/customize' },
};

export const categories: Category[] = [
  { id: 'c1', name: 'L-Shape', slug: 'l-shape', image: img('1540574163026-643ea20ade25'), blurb: 'Generous corner seating', order: 1 },
  { id: 'c2', name: '3-Seater', slug: '3-seater', image: img('1493663284031-b7e3aefcae8e'), blurb: 'The everyday centrepiece', order: 2 },
  { id: 'c3', name: '2-Seater', slug: '2-seater', image: img('1550226891-ef816aed4a98'), blurb: 'Compact and refined', order: 3 },
  { id: 'c4', name: 'Recliners', slug: 'recliners', image: img('1588046130717-0eb0c9a3ba15'), blurb: 'Effortless comfort', order: 4 },
  { id: 'c5', name: 'Sofa Cum Bed', slug: 'sofa-cum-bed', image: img('1524758631624-e2822e304c36'), blurb: 'A second life at night', order: 5 },
  { id: 'c6', name: 'Chesterfield', slug: 'chesterfield', image: img('1538688525198-9b88f6f53126'), blurb: 'Timeless tufted luxury', order: 6 },
  { id: 'c7', name: 'Modular', slug: 'modular', image: img('1616486338812-3dadae4b4ace'), blurb: 'Build it your way', order: 7 },
  { id: 'c8', name: 'Curved', slug: 'curved', image: img('1631049307264-da0ec9d70304'), blurb: 'Soft, sculptural lines', order: 8 },
  { id: 'c9', name: 'Lounge Chairs', slug: 'lounge-chairs', image: img('1586023492125-27b2c045efd7'), blurb: 'A corner of your own', order: 9 },
  { id: 'c10', name: 'Custom', slug: 'custom', image: img('1484101403633-562f891dc89a'), blurb: 'Entirely your design', order: 10 },
];

const sw = (c: string) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='${encodeURIComponent(c)}'/%3E%3C/svg%3E`;

export const products: Product[] = [
  {
    id: 'p1', title: 'Velvet Luna', slug: 'velvet-luna', categorySlug: 'l-shape',
    style: 'Luxury', seating: 5, shape: 'L-Shape',
    description:
      'A sweeping L-shape in deep-pile velvet, built on a kiln-dried hardwood frame with high-resilience foam. Designed to anchor a living room and worn in beautifully over the years.',
    images: [img('1540574163026-643ea20ade25'), img('1555041469-a586c61ea9bc'), img('1616486338812-3dadae4b4ace')],
    variants: [
      { id: 'v1', name: 'Walnut Velvet', swatch: sw('#6b4e3d'), image: img('1540574163026-643ea20ade25') },
      { id: 'v2', name: 'Sand Linen', swatch: sw('#e8dcc8'), image: img('1555041469-a586c61ea9bc') },
      { id: 'v3', name: 'Moss Velvet', swatch: sw('#5b6650'), image: img('1616486338812-3dadae4b4ace') },
    ],
    sizes: ['Compact (240×160 cm)', 'Standard (280×180 cm)', 'Grand (320×200 cm)'],
    dimensions: '280 × 180 × 85 cm (W×D×H)',
    materials: ['Kiln-dried hardwood frame', 'HR foam + feather topper', 'Cotton-blend velvet', 'Solid wood legs'],
    tags: ['bestseller', 'velvet', 'corner'], featured: true, visible: true,
  },
  {
    id: 'p2', title: 'Aria Curve', slug: 'aria-curve', categorySlug: 'curved',
    style: 'Modern', seating: 3, shape: 'Curved',
    description:
      'A sculptural curved three-seater that softens open-plan spaces. Hand-finished seams and a low, inviting back.',
    images: [img('1631049307264-da0ec9d70304'), img('1567016432779-094069958ea5')],
    variants: [
      { id: 'v1', name: 'Ivory Bouclé', swatch: sw('#f1e9db'), image: img('1631049307264-da0ec9d70304') },
      { id: 'v2', name: 'Taupe Weave', swatch: sw('#c4b19a'), image: img('1567016432779-094069958ea5') },
    ],
    sizes: ['Standard (220×95 cm)', 'Grand (260×100 cm)'],
    dimensions: '220 × 95 × 78 cm',
    materials: ['Curved laminated frame', 'HR foam', 'Bouclé upholstery', 'Tapered oak legs'],
    tags: ['curved', 'bouclé'], featured: true, visible: true,
  },
  {
    id: 'p3', title: 'Marlow Chesterfield', slug: 'marlow-chesterfield', categorySlug: 'chesterfield',
    style: 'Classic', seating: 3, shape: 'Chesterfield',
    description:
      'Deep button-tufting, rolled arms and hand-applied studs — a classic Chesterfield crafted to last a generation.',
    images: [img('1538688525198-9b88f6f53126'), img('1493663284031-b7e3aefcae8e')],
    variants: [
      { id: 'v1', name: 'Cognac Leather', swatch: sw('#8a5a3b'), image: img('1538688525198-9b88f6f53126') },
      { id: 'v2', name: 'Charcoal Velvet', swatch: sw('#2a2522'), image: img('1493663284031-b7e3aefcae8e') },
    ],
    sizes: ['2-Seater (180 cm)', '3-Seater (210 cm)'],
    dimensions: '210 × 95 × 80 cm',
    materials: ['Beechwood frame', 'Serpentine springs', 'Top-grain leather / velvet', 'Turned wood legs'],
    tags: ['tufted', 'classic'], featured: true, visible: true,
  },
  {
    id: 'p4', title: 'Nordic Two', slug: 'nordic-two', categorySlug: '2-seater',
    style: 'Minimal', seating: 2, shape: '2-Seater',
    description:
      'A clean, compact two-seater with slim arms and a light wooden base — made for smaller, brighter rooms.',
    images: [img('1550226891-ef816aed4a98'), img('1586023492125-27b2c045efd7')],
    variants: [
      { id: 'v1', name: 'Oat Linen', swatch: sw('#e3d8c3'), image: img('1550226891-ef816aed4a98') },
      { id: 'v2', name: 'Slate Weave', swatch: sw('#6d6b66'), image: img('1586023492125-27b2c045efd7') },
    ],
    sizes: ['Standard (160×85 cm)'],
    dimensions: '160 × 85 × 76 cm',
    materials: ['Solid ash frame', 'HR foam', 'Linen-blend upholstery', 'Ash legs'],
    tags: ['compact', 'scandi'], featured: true, visible: true,
  },
  {
    id: 'p5', title: 'Haven Modular', slug: 'haven-modular', categorySlug: 'modular',
    style: 'Modern', seating: 6, shape: 'Modular',
    description:
      'A fully modular system — add, remove and rearrange units as your home changes. Specify any configuration.',
    images: [img('1616486338812-3dadae4b4ace'), img('1524758631624-e2822e304c36')],
    variants: [
      { id: 'v1', name: 'Fog Grey', swatch: sw('#b9b4ac'), image: img('1616486338812-3dadae4b4ace') },
      { id: 'v2', name: 'Warm Sand', swatch: sw('#e8dcc8'), image: img('1524758631624-e2822e304c36') },
    ],
    sizes: ['3-unit', '4-unit', '5-unit', 'Custom'],
    dimensions: 'From 300 × 180 cm (configurable)',
    materials: ['Modular hardwood frames', 'HR foam', 'Performance fabric', 'Concealed connectors'],
    tags: ['modular', 'configurable'], featured: true, visible: true,
  },
  {
    id: 'p6', title: 'Rest Recliner', slug: 'rest-recliner', categorySlug: 'recliners',
    style: 'Modern', seating: 2, shape: 'Recliner',
    description:
      'Smooth motorised recline with lumbar support and a hidden footrest — comfort engineered into every seat.',
    images: [img('1588046130717-0eb0c9a3ba15'), img('1540574163026-643ea20ade25')],
    variants: [
      { id: 'v1', name: 'Espresso Leather', swatch: sw('#4a362a'), image: img('1588046130717-0eb0c9a3ba15') },
      { id: 'v2', name: 'Stone Fabric', swatch: sw('#cfc6b8'), image: img('1540574163026-643ea20ade25') },
    ],
    sizes: ['Single', '2-Seater'],
    dimensions: '180 × 95 × 100 cm',
    materials: ['Steel recline mechanism', 'Moulded foam', 'Leather / fabric', 'Metal base'],
    tags: ['recliner', 'motorised'], featured: false, visible: true,
  },
];

export const fabrics: Fabric[] = [
  { id: 'f1', name: 'Pile Velvet', type: 'Velvet', swatch: sw('#6b4e3d'), colours: ['#6b4e3d', '#5b6650', '#2a2522', '#8a5a3b'] },
  { id: 'f2', name: 'Belgian Linen', type: 'Linen', swatch: sw('#e8dcc8'), colours: ['#e8dcc8', '#e3d8c3', '#cfc6b8'] },
  { id: 'f3', name: 'Bouclé', type: 'Textured', swatch: sw('#f1e9db'), colours: ['#f1e9db', '#c4b19a'] },
  { id: 'f4', name: 'Top-grain Leather', type: 'Leather', swatch: sw('#8a5a3b'), colours: ['#8a5a3b', '#4a362a', '#2a2522'] },
  { id: 'f5', name: 'Performance Weave', type: 'Easy-clean', swatch: sw('#b9b4ac'), colours: ['#b9b4ac', '#6d6b66', '#cfc6b8'] },
];

export const portfolio: PortfolioProject[] = [
  { id: 'pr1', title: 'Koramangala Residence', city: 'Bengaluru', theme: 'Modern', before: img('1484101403633-562f891dc89a'), after: img('1616486338812-3dadae4b4ace'), description: 'A grey modular system transformed an empty open-plan living area into a warm family space.' },
  { id: 'pr2', title: 'Juhu Sea-View Flat', city: 'Mumbai', theme: 'Minimal', before: img('1524758631624-e2822e304c36'), after: img('1550226891-ef816aed4a98'), description: 'Light oat-linen two-seaters keep the focus on the view.' },
  { id: 'pr3', title: 'Jaipur Haveli', city: 'Jaipur', theme: 'Royal', before: img('1493663284031-b7e3aefcae8e'), after: img('1538688525198-9b88f6f53126'), description: 'A cognac leather Chesterfield anchors a restored heritage drawing room.' },
  { id: 'pr4', title: 'Indiranagar Loft', city: 'Bengaluru', theme: 'Boho', before: img('1586023492125-27b2c045efd7'), after: img('1631049307264-da0ec9d70304'), description: 'A curved bouclé sofa brings softness to an industrial loft.' },
  { id: 'pr5', title: 'Whitefield Villa', city: 'Bengaluru', theme: 'Scandinavian', before: img('1540574163026-643ea20ade25'), after: img('1555041469-a586c61ea9bc'), description: 'Sand-toned modular seating for a bright Scandi-styled villa.' },
  { id: 'pr6', title: 'Banjara Hills Penthouse', city: 'Hyderabad', theme: 'Modern', before: img('1550226891-ef816aed4a98'), after: img('1567016432779-094069958ea5'), description: 'A curved three-seater and lounge chair carve a conversation nook from a vast penthouse living room.' },
  { id: 'pr7', title: 'Alibaug Weekend Home', city: 'Alibaug', theme: 'Boho', before: img('1484101403633-562f891dc89a'), after: img('1524758631624-e2822e304c36'), description: 'Easy-clean performance weave in warm sand — built for salt air, sand and afternoon naps.' },
  { id: 'pr8', title: 'DLF Phase 5 Apartment', city: 'Gurugram', theme: 'Minimal', before: img('1631049307264-da0ec9d70304'), after: img('1588046130717-0eb0c9a3ba15'), description: 'A pair of recliners and a slim two-seater keep a compact apartment calm and uncluttered.' },
  { id: 'pr9', title: 'Fort Kochi Heritage Flat', city: 'Kochi', theme: 'Royal', before: img('1586023492125-27b2c045efd7'), after: img('1493663284031-b7e3aefcae8e'), description: 'Deep charcoal velvet and brass legs echo the colonial bones of a restored heritage home.' },
];

export const testimonials: Testimonial[] = [
  { id: 't1', name: 'Ananya & Rohit', city: 'Bengaluru', photo: img('1616486338812-3dadae4b4ace'), rating: 5, review: 'The craftsmanship is extraordinary. They built our L-shape to the exact size of our bay window — it fits like it was always meant to be there.' },
  { id: 't2', name: 'Meera K.', city: 'Mumbai', photo: img('1550226891-ef816aed4a98'), rating: 5, review: 'From fabric swatches at home to installation, every step felt personal. The linen is holding up beautifully a year on.' },
  { id: 't3', name: 'The Sharmas', city: 'Jaipur', photo: img('1538688525198-9b88f6f53126'), rating: 5, review: 'Our Chesterfield is a heirloom in the making. Worth every day of the wait.' },
];

export const howSteps: HowStep[] = [
  { id: 's1', title: 'Choose', text: 'Browse our collections or start from a blank canvas. Pick a shape and a starting point.' },
  { id: 's2', title: 'Customize', text: 'Set the size, fabric, colour, legs and finish. Share a reference image or room photo.' },
  { id: 's3', title: 'We Craft', text: 'Our artisans build your sofa by hand — frame, foam, upholstery and stitching, checked at every stage.' },
  { id: 's4', title: 'Delivered & Installed', text: 'We deliver across India and install it in your home, ready to live in.' },
];

export const counters: Counter[] = [
  { label: 'Years of experience', value: 22, suffix: '+' },
  { label: 'Sofas built', value: 14000, suffix: '+' },
  { label: 'Happy homes', value: 9500, suffix: '+' },
  { label: 'Cities served', value: 60, suffix: '+' },
];

export const instagramStrip: string[] = [
  img('1555041469-a586c61ea9bc', 600),
  img('1567016432779-094069958ea5', 600),
  img('1540574163026-643ea20ade25', 600),
  img('1538688525198-9b88f6f53126', 600),
  img('1616486338812-3dadae4b4ace', 600),
  img('1631049307264-da0ec9d70304', 600),
  img('1550226891-ef816aed4a98', 600),
  img('1524758631624-e2822e304c36', 600),
];

export const craftImages = {
  hero: img('1555041469-a586c61ea9bc'),         // green velvet sofa — BrandIntro hero
  frame: img('1616486338812-3dadae4b4ace'),     // styled living room
  foam: img('1618220179428-22790b461013'),      // plush armchair — comfort
  fabric: img('1540574163026-643ea20ade25'),    // tan leather sofa — fabric
  stitching: img('1493663284031-b7e3aefcae8e'), // tufted sofa — stitching detail
};

export const about = {
  hero: {
    eyebrow: 'Our story',
    title: 'Two decades at the workbench — now at your door.',
    lede: "VELVO began as a workshop supplying India's finest furniture dealers. Today we've closed the gap between the people who build the sofa and the people who live with it.",
    image: img('1524758631624-e2822e304c36', 1600),
  },
  story: [
    "We spent over twenty years building sofas for other people's showrooms. Our frames held up, our foam kept its shape, and our stitching outlived the trends — but our name was never on the piece.",
    "When customers began asking to buy directly, we listened. VELVO is the same workshop, the same craftspeople and the same obsession with doing it properly — now made to order, direct to your home, without the showroom markup.",
  ],
  milestones: [
    { year: '2003', text: 'Founded as a contract workshop supplying dealers across South India.' },
    { year: '2011', text: 'Moved into our current 40,000 sq ft atelier and doubled the craft team.' },
    { year: '2018', text: 'Introduced in-house foam cutting and performance-fabric upholstery.' },
    { year: '2024', text: 'Launched VELVO — selling made-to-order sofas directly to homes.' },
  ],
  video: {
    poster: img('1616486338812-3dadae4b4ace', 1400),
    url: '', // set a Cloudinary video URL from the admin panel to enable playback
    caption: 'Inside the atelier — from raw hardwood to finished sofa.',
  },
  gallery: [
    img('1540574163026-643ea20ade25', 800), // tan leather sofa
    img('1555041469-a586c61ea9bc', 800),    // green velvet sofa
    img('1567016432779-094069958ea5', 800), // rust sofa
    img('1618220179428-22790b461013', 800), // plush armchair
    img('1616486338812-3dadae4b4ace', 800), // beige sectional
    img('1604014237800-1c9102c219da', 800), // modern living room
  ],
  process: [
    { title: 'Design & measure', text: 'We translate your space, theme and references into a buildable design and exact dimensions.' },
    { title: 'Frame & joinery', text: 'Kiln-dried hardwood is cut, corner-blocked and glued for a frame that holds its shape for decades.' },
    { title: 'Foam & comfort', text: 'High-resilience foam is cut in-house and layered with feather and fibre for lasting support.' },
    { title: 'Upholstery & stitching', text: 'Fabric is cut true to the grain and hand-finished — every seam, pleat and button.' },
    { title: 'Quality check & delivery', text: 'Each sofa is inspected, wrapped, delivered across India and installed in your home.' },
  ],
  values: [
    { title: 'Made to order', text: 'Nothing is mass-produced. Every sofa is built for one home — yours.' },
    { title: 'Built to last', text: 'Hardwood frames and HR foam, warrantied and made to outlive the trends.' },
    { title: 'Honest pricing', text: 'Direct from the workshop. Prices shared openly on request, no showroom markup.' },
    { title: 'Installed, not just shipped', text: 'We deliver and set up in your home across 60+ cities.' },
  ],
};
