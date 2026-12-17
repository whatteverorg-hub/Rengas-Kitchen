import tvEntertainmentUnit from '../assets/portfolio/tv-entertainment-unit.jpg';
import blackGlassWardrobe from '../assets/portfolio/black-glass-wardrobe.jpg';
import navyBlueKitchen from '../assets/portfolio/navy-blue-modular-kitchen.jpg';
import whitePulloutKitchen from '../assets/portfolio/white-corner-pullout-kitchen.jpg';
import blueWhiteKitchen from '../assets/portfolio/blue-white-contemporary-kitchen.jpg';
import blackWhiteIslandKitchen from '../assets/portfolio/black-white-island-kitchen.jpg';

export type ProjectCategory =
  | 'All'
  | 'Modular Kitchens'
  | 'Living Room Interiors'
  | 'Wardrobes & Storage';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  image: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  source: string;
}

export const BUSINESS_INFO = {
  name: 'Rengas Kitchens',
  category: 'Modular Kitchen Designer, Kitchen Furniture Store & Interior Design',
  address: '85L, North Gate, Madurai, S S Colony, Tamil Nadu 625016, India',
  shortAddress: '85L, North Gate, Madurai, S S Colony, Tamil Nadu 625016',
  phoneDisplay: '+91 99523 80269',
  phoneHref: 'tel:+919952380269',
  whatsappNumber: '919952380269',
  whatsappDefaultMessage:
    "Hello Rengas Kitchens! I'm interested in your modular kitchen and interior design services. I'd like to discuss my requirements.",
  googleRating: '4.8',
  googleReviewCount: 224,
  hoursNote: 'Open daily · Closes at 8:30 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rengas+Kitchens+85L+North+Gate+S+S+Colony+Madurai+Tamil+Nadu+625016',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rengas+Kitchens+Madurai+reviews',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? BUSINESS_INFO.whatsappDefaultMessage;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PORTFOLIO_IMAGES = {
  tvUnit: tvEntertainmentUnit,
  wardrobe: blackGlassWardrobe,
  navyKitchen: navyBlueKitchen,
  whiteKitchen: whitePulloutKitchen,
  blueKitchen: blueWhiteKitchen,
  islandKitchen: blackWhiteIslandKitchen,
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'island-kitchen',
    title: 'Monochrome Island Kitchen',
    category: 'Modular Kitchens',
    description:
      'Black and white modular kitchen anchored by a matte black central island, tall built-in cabinetry, and warm wood accents.',
    image: blackWhiteIslandKitchen,
    alt: 'Black and white modular kitchen with a central island and tall white cabinetry by Rengas Kitchens',
    orientation: 'landscape',
  },
  {
    id: 'black-glass-wardrobe',
    title: 'Black-Framed Glass Wardrobe',
    category: 'Wardrobes & Storage',
    description:
      'Sleek black-framed sliding glass wardrobe paired with a full-height dressing mirror and dark stone flooring.',
    image: blackGlassWardrobe,
    alt: 'Premium black-framed glass wardrobe with mirror and dark flooring by Rengas Kitchens',
    orientation: 'portrait',
  },
  {
    id: 'navy-modular-kitchen',
    title: 'Deep Navy Gloss Kitchen',
    category: 'Modular Kitchens',
    description:
      'High-gloss navy blue modular kitchen with frosted glass upper cabinets, speckled stone counters, and integrated chimney.',
    image: navyBlueKitchen,
    alt: 'Navy blue and white L-shaped modular kitchen with high-gloss cabinetry by Rengas Kitchens',
    orientation: 'landscape',
  },
  {
    id: 'tv-entertainment-unit',
    title: 'Fluted Wood TV & Display Unit',
    category: 'Living Room Interiors',
    description:
      'Contemporary TV entertainment unit featuring a vertical wooden slat wall, warm backlit panelling, white base drawers, and a glass display cabinet.',
    image: tvEntertainmentUnit,
    alt: 'TV entertainment unit with wooden slat wall, white storage cabinets and glass display cabinet by Rengas Kitchens',
    orientation: 'landscape',
  },
  {
    id: 'blue-white-kitchen',
    title: 'Contemporary Azure & White Kitchen',
    category: 'Modular Kitchens',
    description:
      'Floor-to-ceiling loft and base cabinetry in vibrant blue and crisp white, paired with black granite countertops and marble-veined backsplash.',
    image: blueWhiteKitchen,
    alt: 'Blue and white contemporary modular kitchen with loft storage by Rengas Kitchens',
    orientation: 'portrait',
  },
  {
    id: 'white-pullout-kitchen',
    title: 'Precision Corner Pull-Out Kitchen',
    category: 'Modular Kitchens',
    description:
      'Crisp white modular kitchen with dark marbled countertops, plinth lighting, and ergonomic corner pull-out drawer storage.',
    image: whitePulloutKitchen,
    alt: 'White modular kitchen with dark countertops and corner pull-out storage drawers by Rengas Kitchens',
    orientation: 'landscape',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'modular-kitchens',
    title: 'Modular Kitchens',
    description:
      'Customized modular kitchens designed around your space, style and everyday needs.',
    image: blackWhiteIslandKitchen,
    alt: 'Bespoke modular kitchen with central island by Rengas Kitchens',
  },
  {
    id: 'wardrobes-storage',
    title: 'Wardrobes & Storage',
    description:
      'Elegant storage solutions that combine functionality with refined design.',
    image: blackGlassWardrobe,
    alt: 'Black-framed sliding glass wardrobe by Rengas Kitchens',
  },
  {
    id: 'tv-units-living',
    title: 'TV Units & Living Spaces',
    description:
      'Modern entertainment units and thoughtfully designed living spaces.',
    image: tvEntertainmentUnit,
    alt: 'Wooden slat wall TV entertainment unit by Rengas Kitchens',
  },
  {
    id: 'bedroom-interiors',
    title: 'Bedroom Interiors',
    description:
      'Stylish bedroom interiors with functional storage and contemporary aesthetics.',
    image: blackGlassWardrobe,
    alt: 'Contemporary bedroom wardrobe and mirror interior by Rengas Kitchens',
  },
  {
    id: 'customized-furniture',
    title: 'Customized Furniture',
    description:
      "Furniture solutions designed to complement your home's interiors.",
    image: whitePulloutKitchen,
    alt: 'Custom cabinetry and pull-out storage craftsmanship by Rengas Kitchens',
  },
  {
    id: 'complete-home-interiors',
    title: 'Complete Home Interiors',
    description:
      'Coordinated interior solutions for a cohesive home design.',
    image: navyBlueKitchen,
    alt: 'Coordinated modular interior design by Rengas Kitchens',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Thoughtful Custom Designs',
  'Quality-Focused Craftsmanship',
  'Functional & Elegant Spaces',
];

export const WHY_CHOOSE_US = [
  {
    title: 'Personalized Design Approach',
    description:
      'Every layout begins with how you cook, live, and move through your home—never a one-size-fits-all template.',
  },
  {
    title: 'Functional Space Planning',
    description:
      'Smart corner mechanisms, loft storage, and ergonomic work zones that maximize every square foot.',
  },
  {
    title: 'Attention to Detail',
    description:
      'Clean edge-banding, aligned hardware, warm accent lighting, and balanced proportions across every surface.',
  },
  {
    title: 'Quality-Focused Finishing',
    description:
      'Selected materials, durable hardware, and crisp installation built for daily Indian household use.',
  },
  {
    title: 'Designs Tailored to Your Home',
    description:
      'Colour palettes, textures, and finishes curated to harmonize with your architecture and natural light.',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'review-1',
    quote:
      'We are very happy with the modular kitchen work done by Rengas Kitchens. The design, finishing and overall quality of work are excellent.',
    source: 'Google Review',
  },
  {
    id: 'review-2',
    quote:
      'Excellent Work! Rengas Kitchen explained the work very clearly and provided all the options available for our Modular kitchen within budget.',
    source: 'Google Review',
  },
  {
    id: 'review-3',
    quote: 'I strongly recommend people to choose them.',
    source: 'Google Review',
  },
];
