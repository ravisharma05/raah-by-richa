import { BagItem, Offer, Order, Product, ProductMetric } from '../types';

export const IMAGES = {
  coordMaroon: '/src/assets/images/prod_coord_maroon_1797315079225.jpg',
  westernMagenta: '/src/assets/images/prod_western_magenta_1797315078138.jpg',
  coordSand: '/src/assets/images/prod_coord_sand_1797315079478.jpg',
  westernKnit: '/src/assets/images/prod_western_knit_1797315079870.jpg',
  knitTop: '/src/assets/images/prod_knit_top_1797315078983.jpg',
  satinSkirt: '/src/assets/images/prod_satin_skirt_1797315079286.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'RBR-C01',
    name: 'Rajkot Maroon Tailored Co-ord Set',
    shortName: 'Maroon Tailored Co-ord',
    category: 'Co-ord sets',
    sub: 'Brunch, office, travel',
    price: 2199,
    img: IMAGES.coordMaroon,
    gallery: [IMAGES.coordMaroon, IMAGES.coordSand, IMAGES.westernKnit],
    tag: 'Bestseller',
    isNew: true,
    description:
      'Structured blazer-cut top paired with fluid wide-leg trousers in breathable cotton-viscose. Designed for brunch, office days, and effortless travel.',
    fabricCare: 'Cotton-Viscose Blend · Dry clean or gentle cold wash',
  },
  {
    id: 'RBR-W02',
    name: 'Bold Magenta Pleated Midi Dress',
    shortName: 'Magenta Pleated Midi',
    category: 'Western wear',
    sub: 'Dresses & trend pieces',
    price: 1899,
    img: IMAGES.westernMagenta,
    gallery: [IMAGES.westernMagenta, IMAGES.coordMaroon, IMAGES.satinSkirt],
    tag: 'New Drop',
    isNew: true,
    description:
      'Knife-pleated magenta georgette midi silhouette with draped wrap bodice, flutter sleeves, and a detachable waist tie for celebratory evenings.',
    fabricCare: 'Soft Georgette with Crepe Lining · Gentle hand wash',
  },
  {
    id: 'RBR-C03',
    name: 'Sand Linen Travel Co-ord Set',
    shortName: 'Sand Linen Co-ord',
    category: 'Co-ord sets',
    sub: 'Brunch, office, travel',
    price: 1949,
    img: IMAGES.coordSand,
    gallery: [IMAGES.coordSand, IMAGES.knitTop, IMAGES.coordMaroon],
    tag: 'Trending',
    isNew: false,
    description:
      'Relaxed button-down shirt and straight wide-leg trousers woven in airy natural linen-cotton, crafted for warm-weather ease and airport style.',
    fabricCare: 'Pure Linen-Cotton · Machine wash cold, steam iron',
  },
  {
    id: 'RBR-W04',
    name: 'Burgundy Knit & Champagne Skirt',
    shortName: 'Burgundy Knit & Skirt',
    category: 'Western wear',
    sub: 'Knitwear & skirts',
    price: 2299,
    img: IMAGES.westernKnit,
    gallery: [IMAGES.westernKnit, IMAGES.satinSkirt, IMAGES.knitTop],
    tag: 'New Drop',
    isNew: true,
    description:
      'Fine-ribbed deep burgundy crewneck knit paired with a luminous champagne satin bias-cut midi skirt featuring concealed side pockets.',
    fabricCare: 'Combed Cotton Knit & Satin Skirt · Gentle cold wash',
  },
  {
    id: 'RBR-N05',
    name: 'Rose Ribbed Knit Top & Trousers',
    shortName: 'Rose Ribbed Knit Set',
    category: 'New arrivals',
    sub: 'Knitwear · Fresh weekly drop',
    price: 1699,
    img: IMAGES.knitTop,
    gallery: [IMAGES.knitTop, IMAGES.coordSand, IMAGES.westernKnit],
    tag: 'New Arrival',
    isNew: true,
    description:
      'Sculpted dusty-rose ribbed knit top styled alongside crisp cream pleated high-waist tailored trousers for polished everyday dressing.',
    fabricCare: 'Stretch Rib Knit & Twill · Cold delicate wash',
  },
  {
    id: 'RBR-N06',
    name: 'Champagne Satin Midi Skirt Set',
    shortName: 'Champagne Satin Skirt',
    category: 'New arrivals',
    sub: 'Skirts & tops · S to XL',
    price: 2049,
    img: IMAGES.satinSkirt,
    gallery: [IMAGES.satinSkirt, IMAGES.westernKnit, IMAGES.westernMagenta],
    tag: 'Limited Drop',
    isNew: true,
    description:
      'Draped ivory wrap-front blouse paired with a fluid champagne gold satin A-line midi skirt—crafted to shimmer softly from dinner to cocktail hour.',
    fabricCare: 'Liquid Silk-Feel Satin · Steam press only',
  },
];

export const DEFAULT_OFFERS: Offer[] = [
  {
    id: 'OFF-1',
    title: 'EXTRA 13% OFF · INSTA FAM SPECIAL',
    code: 'INSTA13',
    discount: 13,
    active: true,
    desc: 'Follow @raah_by_richaa or apply code INSTA13 at checkout.',
  },
  {
    id: 'OFF-2',
    title: 'FREE SHIPPING OVER ₹1,999',
    code: 'FREESHIP',
    discount: 0,
    active: true,
    desc: 'Complimentary pan-India shipping on orders above ₹1,999.',
  },
];

export const DEFAULT_BAG: BagItem[] = [
  {
    id: 'RBR-C01',
    name: 'Rajkot Maroon Tailored Co-ord Set',
    price: 2199,
    size: 'M',
    qty: 1,
    img: IMAGES.coordMaroon,
  },
  {
    id: 'RBR-W02',
    name: 'Bold Magenta Pleated Midi Dress',
    price: 1899,
    size: 'L',
    qty: 1,
    img: IMAGES.westernMagenta,
  },
];

export const DEFAULT_ORDERS: Order[] = [
  {
    id: 'RBR-2048',
    customer: 'Kavya Jadeja (Rajkot)',
    phone: '+91 98251 33410',
    address: 'Race Course Ring Road, Rajkot 360001',
    payMode: 'UPI / Online',
    items: 'Maroon Tailored Co-ord Set (M)',
    units: 1,
    total: 1913,
    status: 'Dispatched',
    time: '18 mins ago',
  },
  {
    id: 'RBR-2047',
    customer: 'Nidhi Shah (Ahmedabad)',
    phone: '+91 98980 71204',
    address: 'Satellite Road, Ahmedabad 380015',
    payMode: 'UPI / Online',
    items: 'Magenta Pleated Midi (M), Rose Knit Set (L)',
    units: 2,
    total: 3130,
    status: 'Packed',
    time: '1 hr ago',
  },
  {
    id: 'RBR-2046',
    customer: 'Riya Parmar (Rajkot)',
    phone: '+91 97240 55891',
    address: 'Panchwati Main Road, Rajkot 360004',
    payMode: 'Rajkot Store Pickup',
    items: 'Champagne Satin Skirt Set (S)',
    units: 1,
    total: 2049,
    status: 'Store Pickup',
    time: '3 hrs ago',
  },
];

export const DEFAULT_PRODUCT_METRICS: ProductMetric[] = [
  { productId: 'RBR-C01', unitsSold: 42, revenue: 92358, stock: 6 },
  { productId: 'RBR-W02', unitsSold: 35, revenue: 66465, stock: 19 },
  { productId: 'RBR-N05', unitsSold: 26, revenue: 44174, stock: 24 },
  { productId: 'RBR-N06', unitsSold: 21, revenue: 45653, stock: 14 },
  { productId: 'RBR-C03', unitsSold: 14, revenue: 27286, stock: 16 },
  { productId: 'RBR-W04', unitsSold: 12, revenue: 27588, stock: 11 },
];

export function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function safeSet<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota or private mode failures
  }
}

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}
