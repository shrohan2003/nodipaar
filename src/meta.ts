import { findProduct } from './data/products'

const pages: Record<string, [title: string, description: string]> = {
  '/': ['Nodipaar | Modern clothes from the riverbank', 'A concept clothing store for modern Bangladeshi wardrobes: saris, tunics, shirts, jackets and accessories.'],
  '/shop': ['Shop everything | Nodipaar', 'Filter every Nodipaar piece by size, colour, type and price.'],
  '/lookbook': ['Lookbook: Six hours by the water | Nodipaar', 'Outfits from morning fog to evening light, with every piece listed.'],
  '/about': ['About | Nodipaar', 'What the name means, how the clothes are planned and who built this demo store.'],
  '/contact': ['Contact and delivery | Nodipaar', 'Delivery, exchanges and a message form for the Nodipaar demo store.'],
  '/wishlist': ['Saved pieces | Nodipaar', 'The pieces you saved.'],
  '/bag': ['Your bag | Nodipaar', 'Review the pieces in your bag.'],
  '/checkout': ['Checkout | Nodipaar', 'A demo checkout. Nothing is sent or stored.'],
}

export function pageMeta(path: string) {
  const product = findProduct(path.match(/^\/products\/([^/]+)$/)?.[1])
  if (product) {
    return { title: `${product.name} | Nodipaar`, description: product.summary, image: '/look/share.jpg' }
  }
  const [title, description] = pages[path] ?? ['Page not found | Nodipaar', 'This page does not exist.']
  return { title, description, image: '/look/share.jpg' }
}
