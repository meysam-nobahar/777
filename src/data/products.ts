export type ProductImage = {
  /** WebP file used on product cards and other compact placements. */
  card: string;
  cardWidth: number;
  cardHeight: number;
  /** Larger WebP file used on the product page. */
  detail: string;
  detailWidth: number;
  detailHeight: number;
};

export type Product = {
  /** Used in the product page address: /products/<slug> */
  slug: string;
  /** Trade name printed on the packaging. */
  tradeName: string;
  /** Compound name printed on the packaging. */
  compound: string;
  /** Concentration printed on the packaging. */
  concentration: string;
  /** Pack format printed on the packaging. */
  packaging: string;
  image: ProductImage;
  imageAlt: string;
};

/**
 * The five products in the Real 777 Labs catalogue.
 * Edit the text values here to update every card and product page.
 * Product images live in public/images/products and are described in README.md.
 */
export const products: Product[] = [
  {
    slug: 'real-pro',
    tradeName: 'Real / PRO',
    compound: 'Testosterone Propionate',
    concentration: '100 mg/ml',
    packaging: '10 ampoules × 1 ml',
    image: {
      card: '/images/products/real-pro-card.webp',
      cardWidth: 800,
      cardHeight: 669,
      detail: '/images/products/real-pro.webp',
      detailWidth: 1260,
      detailHeight: 1052,
    },
    imageAlt:
      'Real / PRO carton and ampoules from the Real 777 Labs packaging, showing 100 mg/ml and Testosterone Propionate.',
  },
  {
    slug: 'real-enan-250',
    tradeName: 'Real / ENAN 250',
    compound: 'Testosterone Enanthate',
    concentration: '250 mg/ml',
    packaging: '10 ampoules × 1 ml',
    image: {
      card: '/images/products/real-enan-250-card.webp',
      cardWidth: 800,
      cardHeight: 332,
      detail: '/images/products/real-enan-250.webp',
      detailWidth: 1600,
      detailHeight: 665,
    },
    imageAlt:
      'Real / ENAN 250 cartons and ampoules from the Real 777 Labs packaging artwork for Testosterone Enanthate, 250 mg/ml.',
  },
  {
    slug: 'real-deca',
    tradeName: 'Real / DECA',
    compound: 'Nandrolone Decanoate',
    concentration: '250 mg/ml',
    packaging: '10 ampoules × 1 ml',
    image: {
      card: '/images/products/real-deca-card.webp',
      cardWidth: 800,
      cardHeight: 346,
      detail: '/images/products/real-deca.webp',
      detailWidth: 1600,
      detailHeight: 692,
    },
    imageAlt:
      'Real / DECA cartons and ampoules from the Real 777 Labs packaging artwork for Nandrolone Decanoate, 250 mg/ml.',
  },
  {
    slug: 'real-win',
    tradeName: 'Real / WIN',
    compound: 'Stanozolol',
    concentration: '50 mg/ml',
    packaging: '10 ampoules × 1 ml',
    image: {
      card: '/images/products/real-win-card.webp',
      cardWidth: 800,
      cardHeight: 604,
      detail: '/images/products/real-win.webp',
      detailWidth: 1026,
      detailHeight: 775,
    },
    imageAlt:
      'Real / WIN carton label from the Real 777 Labs packaging artwork, showing Stanozolol USP and the 50 mg/ml strength.',
  },
  {
    slug: 'real-equi',
    tradeName: 'Real / EQUI',
    compound: 'Boldenone Undecylenate',
    concentration: '250 mg/ml',
    packaging: '10 ampoules × 1 ml',
    image: {
      card: '/images/products/real-equi-card.webp',
      cardWidth: 800,
      cardHeight: 268,
      detail: '/images/products/real-equi.webp',
      detailWidth: 2240,
      detailHeight: 750,
    },
    imageAlt:
      'Real / EQUI cartons and ampoules from the Real 777 Labs packaging artwork for Boldenone Undecylenate, 250 mg/ml.',
  },
];

export function getProductBySlug(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug);
}
