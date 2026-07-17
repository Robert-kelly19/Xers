export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  collection: 'tshirts' | 'hoodies' | 'caps';
  images: string[];
  sizes: string[];
  colors: ProductColor[];
};

export const products: Product[] = [
  {
    id: 1,
    slug: 'tshirt',
    name: 'T-Shirt',
    description: 'A premium tee built around soft cotton, a relaxed fit, and bold cultural identity.',
    price: 10000,
    collection: 'tshirts',
    images: ['/images/kwatam_pink.jpeg','/images/kwatap_pink.jpeg','/images/kwatam_white.jpeg','/images/kwatap_white.jpeg','/images/kwatam_black.jpeg', '/images/kwatap_black.jpeg', '/images/kwatam_brown.jpeg','/images/kwatap_brown.jpeg',],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Pink', hex: '#E96D9C' },
      { name: 'White', hex: '#F5F5F5' },
      { name: 'Black', hex: '#111111' },
      { name: 'Maroon', hex: '#800000' },
    ],
  },
  {
    id: 2,
    slug: 'kwata-pikin-hoodie',
    name: 'Kwata Pikin Hoodie',
    description: 'A heavyweight hoodie with a structured silhouette, soft interior fleece, and premium finishing.',
    price: 20000,
    collection: 'hoodies',
    images: ['/images/hoodie_blackb.jpeg','/images/hoodie_blackf.jpeg', '/images/hoodie_whitef.jpeg','/images/hoodie_whiteb.jpeg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F5F5F5' },
    ],
  },
  {
    id: 3,
    slug: 'face-cap',
    name: 'Face Cap',
    description: 'A clean cap with a bold profile and lightweight structure, made for all-day wear and easy styling.',
    price: 5000,
    collection: 'caps',
    images: ['/images/cap.png',],
    sizes: ['One Size'],
    colors: [
      { name: 'Black', hex: '#111111' },
    ],
  },
  {
    id: 4,
    slug: 'signature-tee',
    name: 'Signature Tee',
    description: 'An everyday essential with a slightly oversized fit and a sharp, minimal finish.',
    price: 10000,
    collection: 'tshirts',
    images: ['/images/mm_pink.jpeg', '/images/njoku_pink.jpeg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Pink', hex: '#E96D9C' },
    ],
  },
];

export const collections = [
  {
    slug: 'tshirts',
    title: 'T-Shirt Collection',
    description: 'Everyday staples with a bold streetwear edge and premium comfort.',
    image: '/images/kwatam_white.jpeg',
  },
  {
    slug: 'caps',
    title: 'Cap Collection',
    description: 'A clean cap with a bold profile and lightweight structure, made for all-day wear and easy styling.',
    image: '/images/cap.png',
  },
  {
    slug: 'hoodies',
    title: 'Hoodie Collection',
    description: 'Layered essentials with heavy texture and a relaxed finish.',
    image: '/images/hoodie_blackb.jpeg',
  },
];

export function getProductById(id: string | number) {
  return products.find((product) => product.id === Number(id) || product.slug === String(id));
}

export function getProductsByCollection(collection: string) {
  return products.filter((product) => product.collection === collection);
}
