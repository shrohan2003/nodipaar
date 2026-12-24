import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { findProduct, products, totalStock } from '../data/products'
import { applyFilters, readFilters, writeFilters } from '../lib/filters'

const run = (query: string) => applyFilters(products, readFilters(new URLSearchParams(query)))

describe('filters', () => {
  it('shows everything when nothing is chosen', () => {
    expect(run('')).toHaveLength(products.length)
  })

  it('only finds a size in a colour that has that size', () => {
    // The red crew tee is sold out in L, but other colours have it.
    expect(run('size=L').map((p) => p.slug)).toContain('everyday-crew-tee')
    expect(run('size=L&colour=red').map((p) => p.slug)).not.toContain('everyday-crew-tee')
  })

  it('combines department, price and stock', () => {
    const found = run('dept=Women&max=3000&stock=1')
    expect(found.length).toBeGreaterThan(0)
    expect(found.every((p) => p.dept === 'Women' && p.price <= 3000 && totalStock(p) > 0)).toBe(true)
  })

  it('needs every search word to match', () => {
    expect(run('q=red+dress').map((p) => p.slug)).toContain('krishnochura-dress')
    expect(run('q=red+dress+zebra')).toEqual([])
  })

  it('sorts without changing the catalogue', () => {
    const before = products.map((p) => p.slug)
    const prices = run('sort=low').map((p) => p.price)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
    expect(products.map((p) => p.slug)).toEqual(before)
  })

  it('keeps the same filters after a trip through the address bar', () => {
    const filters = readFilters(new URLSearchParams('q=linen&dept=Men&type=Shirts&size=M,L&colour=white&max=5000&stock=1&sort=high'))
    expect(readFilters(writeFilters(filters))).toEqual(filters)
  })
})

describe('catalogue', () => {
  it('has a stock number for every size, real partners and photos on disk', () => {
    for (const p of products) {
      for (const c of p.colours) {
        expect(c.stock, `${p.slug} ${c.id}`).toHaveLength(p.sizes.length)
        for (const photo of c.photos) for (const w of [420, 840, 1100]) expect(existsSync(`public/photos/${photo}-${w}.avif`), photo).toBe(true)
      }
      for (const slug of p.goesWith) expect(findProduct(slug), slug).toBeDefined()
    }
  })
})
