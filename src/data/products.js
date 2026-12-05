const imageModules = import.meta.glob('../assets/images/products/*.webp', {
  eager: true,
  import: 'default',
})
const IMAGE_WIDTHS = [480, 960, 1440]
function resolveImage(base, { view, alt }) {
  const sources = IMAGE_WIDTHS.map((width) => {
    const url = imageModules[`../assets/images/products/${base}-${width}.webp`]
    if (!url) throw new Error(`Missing product image rendition: ${base}-${width}.webp`)
    return {
      width,
      url,
    }
  })
  return {
    view,
    alt,
    src: sources[1].url,
    srcSet: sources.map(({ url, width }) => `${url} ${width}w`).join(', '),
  }
}
const PLACEHOLDER = {
  material: '[Material — to be provided]',
}
export const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Accessories']
export const PRODUCTS = [
  {
    id: 'unfinished-tee',
    name: 'Unfinished tee',
    collection: 'Unfinished',
    category: 'Tops',
    price: 149220,
    colors: ['Grey'],
    stock: {
      1: 3,
      2: 8,
      3: 5,
    },
    material: PLACEHOLDER.material,
    fit: '[Fit — to be provided]',
    description:
      '[Placeholder description] Washed heavyweight jersey with a raw, cut hem. Product copy to be provided.',
    images: [
      resolveImage('unfinished-tee-front', {
        view: 'Front',
        alt: 'Unfinished tee, front view in washed grey with Archive Unfinished Rest of Tale 1211 graphic',
      }),
      resolveImage('unfinished-tee-back', {
        view: 'Back',
        alt: 'Unfinished tee, plain back view in washed grey with raw hem',
      }),
    ],
  },
  {
    id: 'suede-jacket',
    name: 'Winter Spring Tree ‘1 Collection Suede Jacket',
    collection: 'Winter Spring Tree ‘1',
    category: 'Tops',
    price: 391000,
    colors: ['Camel'],
    stock: {
      M: 4,
      L: 2,
      XL: 0,
    },
    material: PLACEHOLDER.material,
    fit: '[Fit — to be provided]',
    description:
      '[Placeholder description] Boxy suede-feel jacket with snap closure and hand-lettered “from roots we grow” artwork. Product copy to be provided.',
    images: [
      resolveImage('suede-jacket-front', {
        view: 'Front',
        alt: 'Winter Spring Tree ‘1 suede jacket, front view in camel with from roots we grow artwork',
      }),
      resolveImage('suede-jacket-angle', {
        view: 'Detail',
        alt: 'Winter Spring Tree ‘1 suede jacket, angled detail view in camel',
      }),
      resolveImage('suede-jacket-back', {
        view: 'Back',
        alt: 'Winter Spring Tree ‘1 suede jacket, back view in camel with rest of tale embroidery',
      }),
    ],
  },
]
export function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id)
}
export function getFeaturedProducts() {
  return PRODUCTS
}
export function getRelatedProducts(id) {
  return PRODUCTS.filter((product) => product.id !== id)
}
