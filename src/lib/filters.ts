import { totalStock, type Family, type Product } from '../data/products'

export const SORTS = {
  featured: 'Featured',
  low: 'Price, low to high',
  high: 'Price, high to low',
  name: 'Name, A to Z',
} as const
export type Sort = keyof typeof SORTS

export interface Filters {
  q: string
  dept: string
  type: string[]
  size: string[]
  colour: Family[]
  max: number | null
  stock: boolean
  sort: Sort
}

const list = (params: URLSearchParams, key: string) => params.get(key)?.split(',').filter(Boolean) ?? []

/** Filters live in the address bar, so a filtered list can be shared or reloaded. */
export function readFilters(params: URLSearchParams): Filters {
  const sort = params.get('sort') ?? ''
  const max = Number(params.get('max'))
  return {
    q: params.get('q') ?? '',
    dept: params.get('dept') ?? '',
    type: list(params, 'type'),
    size: list(params, 'size'),
    colour: list(params, 'colour') as Family[],
    max: max > 0 ? max : null,
    stock: params.get('stock') === '1',
    sort: sort in SORTS ? (sort as Sort) : 'featured',
  }
}

export function writeFilters(f: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (f.q.trim()) params.set('q', f.q)
  if (f.dept) params.set('dept', f.dept)
  for (const key of ['type', 'size', 'colour'] as const) if (f[key].length) params.set(key, f[key].join(','))
  if (f.max) params.set('max', String(f.max))
  if (f.stock) params.set('stock', '1')
  if (f.sort !== 'featured') params.set('sort', f.sort)
  return params
}

const haystack = (p: Product) =>
  [p.name, p.type, p.dept, p.fabric, p.summary, ...p.colours.flatMap((c) => [c.name, c.family])].join(' ').toLowerCase()

export function applyFilters(products: Product[], f: Filters): Product[] {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean)
  const found = products.filter((p) => {
    if (f.dept && p.dept !== f.dept) return false
    if (f.type.length && !f.type.includes(p.type)) return false
    if (f.max && p.price > f.max) return false
    if (f.stock && totalStock(p) === 0) return false
    // Size and colour must match on the same variant: "red in M" means a red M exists.
    if (f.colour.length || f.size.length) {
      const match = p.colours.some(
        (c) =>
          (!f.colour.length || f.colour.includes(c.family)) &&
          (!f.size.length || p.sizes.some((s, i) => f.size.includes(s) && (c.stock[i] ?? 0) > 0)),
      )
      if (!match) return false
    }
    const text = words.length ? haystack(p) : ''
    return words.every((w) => text.includes(w))
  })
  if (f.sort === 'low') return found.toSorted((a, b) => a.price - b.price)
  if (f.sort === 'high') return found.toSorted((a, b) => b.price - a.price)
  if (f.sort === 'name') return found.toSorted((a, b) => a.name.localeCompare(b.name))
  return found
}

export const activeCount = (f: Filters) =>
  f.type.length + f.size.length + f.colour.length + Number(!!f.max) + Number(f.stock) + Number(!!f.dept)
