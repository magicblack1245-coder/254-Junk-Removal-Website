export const BUSINESS = {
  name: '254 Junk Removal',
  phone: '(352) 874-6528',
  phoneHref: 'tel:+13528746528',
  serviceArea: 'North-Central & West-Central Florida',
  email: 'info@254junkremoval.com',
};

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  alt: string;
  examples: string[];
}

export const SERVICES: Service[] = [
  {
    slug: 'junk-removal',
    title: 'Junk Removal',
    short:
      'Get rid of unwanted household items, clutter, and miscellaneous junk with convenient junk removal services.',
    description:
      'From single items to whole-room clear-outs, we remove unwanted household items, clutter, and miscellaneous junk so you can reclaim your space. Point to what needs to go and our crew handles the lifting, loading, and hauling from start to finish.',
    image: '/images/service-junk-removal.jpg',
    alt: 'Worker loading unwanted furniture and household junk into a removal van',
    examples: [
      'Household junk removal',
      'Unwanted item removal',
      'Residential cleanup',
      'Loaded hauling trucks',
    ],
  },
  {
    slug: 'haul-trash',
    title: 'Haul Trash',
    short:
      'Clear unwanted trash and materials from your property with reliable hauling solutions.',
    description:
      'Got trash and unwanted materials piling up? We haul it away quickly and responsibly. From bagged trash to bulky materials, our hauling solutions clear your property without the back-breaking work.',
    image: '/images/service-haul-trash.jpg',
    alt: 'Crew loading trash bags onto a hauling truck during a property cleanup',
    examples: ['Trash hauling', 'General property cleanup', 'Loaded truck removal', 'Bulk item pickup'],
  },
  {
    slug: 'cleanouts',
    title: 'Cleanouts',
    short:
      'Clear out unwanted belongings, accumulated items, and clutter from residential and other properties.',
    description:
      'Garages, homes, and properties that have accumulated years of belongings need a careful, thorough approach. We clear out unwanted items and accumulated clutter room by room, leaving the space ready for whatever comes next.',
    image: '/images/service-cleanouts.jpg',
    alt: 'Cluttered garage packed with accumulated household items before a cleanout',
    examples: [
      'Garage cleanouts',
      'Residential cleanouts',
      'Property clearing',
      'Before-and-after transformations',
    ],
  },
  {
    slug: 'furniture-delivery',
    title: 'Furniture Delivery',
    short: 'Get assistance with furniture transportation and delivery for your property needs.',
    description:
      'Need furniture moved or delivered? Our team transports sofas, tables, chairs, and household furniture carefully and efficiently, so your pieces arrive exactly where you need them.',
    image: '/images/service-furniture-delivery.jpg',
    alt: 'Movers carrying a sofa into a home during a furniture delivery',
    examples: ['Sofas and sectionals', 'Tables and chairs', 'Bedroom furniture', 'Household furniture transport'],
  },
  {
    slug: 'appliance-removal',
    title: 'Appliance Removal',
    short: 'Remove unwanted household appliances and bulky items to make more room in your space.',
    description:
      'Old appliances are heavy, awkward, and hard to dispose of properly. We remove refrigerators, washing machines, dryers, and other bulky household appliances and haul them away for responsible disposal.',
    image: '/images/service-appliance-removal.jpg',
    alt: 'Old household appliances collected for removal and hauling',
    examples: ['Refrigerators and freezers', 'Washing machines', 'Dryers', 'Other bulky appliances'],
  },
  {
    slug: 'debris-removal',
    title: 'Debris Removal',
    short: 'Clear unwanted debris and materials from property cleanup and improvement projects.',
    description:
      'Cleanup and improvement projects leave behind debris that ordinary trash service will not touch. We haul away general debris, yard and outdoor debris, and property cleanup materials so your project can move forward.',
    image: '/images/service-debris-removal.jpg',
    alt: 'Pile of construction and property debris ready for removal',
    examples: [
      'General debris',
      'Yard and outdoor debris',
      'Property cleanup materials',
      'Loaded hauling trucks',
    ],
  },
];

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'What areas do you serve?',
    a: 'We serve North-Central and West-Central Florida. If you are in or around the region, call (352) 874-6528 and we will let you know how we can help.',
  },
  {
    q: 'How much does junk removal cost?',
    a: 'Pricing depends on the type and amount of items to remove. Call us or request a free quote and we will discuss your project and give you a clear picture of the next steps.',
  },
  {
    q: 'Do I need to be home during the pickup?',
    a: 'It helps to have someone available to show us what needs to go, but we can work with you on arrangements. Just mention your situation when you contact us.',
  },
  {
    q: 'What items will you take?',
    a: 'We remove household junk, furniture, appliances, trash, and debris from cleanup projects. If you are unsure about a specific item, give us a call and ask.',
  },
  {
    q: 'How do I get started?',
    a: 'Call (352) 874-6528 or fill out the quote request form. Tell us what you need removed and we will discuss your project and next steps.',
  },
];
