import { findProduct, stockOf, type Product } from '../data/products'
import { createPersisted } from './persisted'

export interface BagLine {
  slug: string
  colour: string
  size: string
  qty: number
}

export const FREE_DELIVERY_FROM = 5000
export const DELIVERY = { dhaka: 80, outside: 150 } as const
export type DeliveryZone = keyof typeof DELIVERY
const MAX_PER_LINE = 5

const same = (a: Omit<BagLine, 'qty'>, b: Omit<BagLine, 'qty'>) =>
  a.slug === b.slug && a.colour === b.colour && a.size === b.size

/** The most of one item a visitor can hold: what is in stock, up to five. */
export function maxQty(line: Omit<BagLine, 'qty'>): number {
  const product = findProduct(line.slug)
  return product ? Math.min(MAX_PER_LINE, stockOf(product, line.colour, line.size)) : 0
}

export function addLine(lines: BagLine[], line: BagLine): BagLine[] {
  const limit = maxQty(line)
  if (limit === 0) return lines
  const existing = lines.find((l) => same(l, line))
  if (!existing) return [...lines, { ...line, qty: Math.min(line.qty, limit) }]
  return lines.map((l) => (l === existing ? { ...l, qty: Math.min(l.qty + line.qty, limit) } : l))
}

export function setQty(lines: BagLine[], line: BagLine, qty: number): BagLine[] {
  if (qty < 1) return lines.filter((l) => !same(l, line))
  return lines.map((l) => (same(l, line) ? { ...l, qty: Math.min(qty, maxQty(l)) } : l))
}

export const countItems = (lines: BagLine[]) => lines.reduce((sum, l) => sum + l.qty, 0)

export function totals(lines: BagLine[], zone: DeliveryZone = 'dhaka') {
  const subtotal = lines.reduce((sum, l) => sum + (findProduct(l.slug)?.price ?? 0) * l.qty, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY[zone]
  return { subtotal, delivery, total: subtotal + delivery, untilFree: Math.max(0, FREE_DELIVERY_FROM - subtotal) }
}

/** Drops anything that no longer exists or sold out, and trims quantities. */
export function parseBag(saved: unknown): BagLine[] {
  if (!Array.isArray(saved)) return []
  return saved.reduce<BagLine[]>((lines, raw) => {
    const { slug, colour, size, qty } = (raw ?? {}) as Partial<BagLine>
    if (typeof slug !== 'string' || typeof colour !== 'string' || typeof size !== 'string') return lines
    return Number.isInteger(qty) && qty! > 0 ? addLine(lines, { slug, colour, size, qty: qty! }) : lines
  }, [])
}

const parseWishlist = (saved: unknown): string[] =>
  Array.isArray(saved) ? saved.filter((s): s is string => typeof s === 'string' && !!findProduct(s)) : []

export const bag = createPersisted<BagLine[]>('nodipaar.bag', [], parseBag)
export const wishlist = createPersisted<string[]>('nodipaar.wishlist', [], parseWishlist)

export function toggleWish(product: Product) {
  const saved = wishlist.get()
  wishlist.set(saved.includes(product.slug) ? saved.filter((s) => s !== product.slug) : [product.slug, ...saved])
}
