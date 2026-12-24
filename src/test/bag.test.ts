import { describe, expect, it } from 'vitest'
import { products, stockOf } from '../data/products'
import { addLine, countItems, parseBag, setQty, totals } from '../lib/bag'

const tee = { slug: 'everyday-crew-tee', colour: 'teal', size: 'M', qty: 1 }
const lastPieces = { slug: 'long-road-weekender', colour: 'brown', size: 'One size', qty: 1 }

describe('bag', () => {
  it('adds up the same item instead of listing it twice', () => {
    const lines = addLine(addLine([], tee), tee)
    expect(lines).toEqual([{ ...tee, qty: 2 }])
  })

  it('keeps sizes and colours apart', () => {
    expect(addLine(addLine([], tee), { ...tee, size: 'L' })).toHaveLength(2)
    expect(addLine(addLine([], tee), { ...tee, colour: 'blue' })).toHaveLength(2)
  })

  it('never holds more than the stock, or more than five', () => {
    expect(addLine([], { ...lastPieces, qty: 9 })[0]!.qty).toBe(2)
    expect(addLine([], { ...tee, qty: 9 })[0]!.qty).toBe(5)
  })

  it('refuses a sold-out size', () => {
    const { slug } = tee
    expect(stockOf(products.find((p) => p.slug === slug)!, 'red', 'L')).toBe(0)
    expect(addLine([], { slug, colour: 'red', size: 'L', qty: 1 })).toEqual([])
  })

  it('changes and removes quantities', () => {
    const lines = addLine([], tee)
    expect(setQty(lines, tee, 3)[0]!.qty).toBe(3)
    expect(setQty(lines, tee, 0)).toEqual([])
  })

  it('charges delivery until the order is large enough', () => {
    const small = addLine([], tee)
    expect(totals(small)).toMatchObject({ subtotal: 850, delivery: 80, total: 930, untilFree: 4150 })
    expect(totals(small, 'outside').delivery).toBe(150)
    expect(totals(addLine([], lastPieces)).delivery).toBe(0)
    expect(totals([]).total).toBe(0)
  })

  it('survives damaged saved data', () => {
    expect(parseBag('nonsense')).toEqual([])
    expect(parseBag([null, { slug: 'gone', colour: 'x', size: 'M', qty: 1 }, { ...tee, qty: -2 }, tee])).toEqual([tee])
    expect(countItems(parseBag([{ ...tee, qty: 99 }]))).toBe(5)
  })
})
