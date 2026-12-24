import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ProductCard } from '../components/ProductCard'
import { DEPTS, FAMILIES, products, SIZES, TYPES } from '../data/products'
import { activeCount, applyFilters, readFilters, SORTS, writeFilters, type Filters, type Sort } from '../lib/filters'
import { taka } from '../lib/money'
import { useHydrated } from '../lib/persisted'

const PRICES = [1500, 3000, 5000]
const empty = new URLSearchParams()

export function Shop() {
  const [params, setParams] = useSearchParams()
  // The prerendered page has no filters, so read them only once React is in charge.
  const hydrated = useHydrated()
  const filters = useMemo(() => readFilters(hydrated ? params : empty), [hydrated, params])
  const found = useMemo(() => applyFilters(products, filters), [filters])
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState(filters.q)

  useEffect(() => setQuery(filters.q), [filters.q])

  const update = (change: Partial<Filters>) =>
    setParams(writeFilters({ ...filters, ...change }), { replace: true, preventScrollReset: true })
  const toggle = <K extends 'type' | 'size' | 'colour'>(key: K, value: Filters[K][number]) => {
    const list = filters[key] as string[]
    update({ [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] })
  }
  const clear = () => update({ q: '', dept: '', type: [], size: [], colour: [], max: null, stock: false })

  const active = activeCount(filters)
  const types = TYPES.filter((t) => !filters.dept || products.some((p) => p.type === t && p.dept === filters.dept))
  const title = filters.q ? `“${filters.q}”` : filters.type.length === 1 ? filters.type[0] : filters.dept || 'Everything'

  return (
    <div className="shop">
      <div className="shop__head">
        <h1>{title}</h1>
        <p aria-live="polite">{found.length} {found.length === 1 ? 'piece' : 'pieces'}</p>
      </div>

      <div className="shop__bar">
        <button type="button" className="shop__toggle" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>
          Filters{active > 0 && ` (${active})`}
        </button>
        <div className="segment" role="group" aria-label="Department">
          {['', ...DEPTS].map((dept) => (
            <button key={dept} type="button" aria-pressed={filters.dept === dept} onClick={() => update({ dept, type: [] })}>
              {dept || 'All'}
            </button>
          ))}
        </div>
        <label className="sort">
          <span aria-hidden="true">Sort by</span>
          <select aria-label="Sort by" value={filters.sort} onChange={(e) => update({ sort: e.target.value as Sort })}>
            {Object.entries(SORTS).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
      </div>

      <div className="shop__body">
        <form id="filters" className={open ? 'filters is-open' : 'filters'} aria-label="Filters" onSubmit={(e) => { e.preventDefault(); setOpen(false) }}>
          <label className="field">
            <span>Search</span>
            <input type="search" value={query} placeholder="Linen, red, jacket…" onChange={(e) => { setQuery(e.target.value); update({ q: e.target.value }) }} />
          </label>
          <fieldset>
            <legend>Colour</legend>
            <div className="filters__colours">
              {FAMILIES.map((f) => (
                <button key={f.id} type="button" aria-pressed={filters.colour.includes(f.id)} onClick={() => toggle('colour', f.id)}>
                  <i style={{ background: f.hex }} />{f.name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Size</legend>
            <div className="filters__sizes">
              {SIZES.map((s) => (
                <button key={s} type="button" aria-pressed={filters.size.includes(s)} onClick={() => toggle('size', s)}>{s}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Type</legend>
            {types.map((t) => (
              <label key={t} className="check">
                <input type="checkbox" checked={filters.type.includes(t)} onChange={() => toggle('type', t)} />{t}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            {[null, ...PRICES].map((p) => (
              <label key={p ?? 0} className="check">
                <input type="radio" name="price" checked={filters.max === p} onChange={() => update({ max: p })} />
                {p ? `Up to ${taka(p)}` : 'Any price'}
              </label>
            ))}
          </fieldset>
          <label className="check">
            <input type="checkbox" checked={filters.stock} onChange={(e) => update({ stock: e.target.checked })} />Hide sold-out pieces
          </label>
          {(active > 0 || filters.q) && <button type="button" className="link" onClick={clear}>Clear everything</button>}
          <button type="submit" className="button filters__done">Show {found.length} {found.length === 1 ? 'piece' : 'pieces'}</button>
        </form>

        {found.length ? (
          <div className="grid">
            <h2 className="sr-only">Results</h2>
            {found.map((p, i) => <ProductCard key={p.slug} product={p} family={filters.colour} priority={i < 2} />)}
          </div>
        ) : (
          <div className="empty">
            <h2>Nothing matches all of that</h2>
            <p>Remove a size or a colour, or start again with the full collection.</p>
            <button type="button" className="button" onClick={clear}>Show everything</button>
          </div>
        )}
      </div>
    </div>
  )
}
