import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { Dialog } from '../components/Dialog'
import { Photo } from '../components/Photo'
import { ProductCard } from '../components/ProductCard'
import { SizeGuide } from '../components/SizeGuide'
import { WishButton } from '../components/WishButton'
import { findColour, findProduct, totalStock, type Product } from '../data/products'
import { addLine, bag, FREE_DELIVERY_FROM } from '../lib/bag'
import { taka } from '../lib/money'
import { useHydrated } from '../lib/persisted'
import { NotFound } from './NotFound'
import { asset } from '../lib/asset'

function Details({ product }: { product: Product }) {
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const colour = findColour(product, hydrated ? params.get('colour') : null)
  const single = product.sizes.length === 1
  const [size, setSize] = useState(single ? product.sizes[0]! : '')
  const [guide, setGuide] = useState(false)
  const [message, setMessage] = useState<'added' | 'pick' | 'full' | null>(null)

  const left = size ? (colour.stock[product.sizes.indexOf(size)] ?? 0) : null
  const soldOut = totalStock(product) === 0
  const colourGone = colour.stock.every((n) => n === 0)

  useEffect(() => setMessage(null), [colour.id, size])

  const pickColour = (id: string) => setParams({ colour: id }, { replace: true, preventScrollReset: true })

  const add = () => {
    if (!size) return setMessage('pick')
    const before = bag.get()
    const after = addLine(before, { slug: product.slug, colour: colour.id, size, qty: 1 })
    const count = (lines: typeof before) => lines.reduce((n, l) => n + l.qty, 0)
    bag.set(after)
    setMessage(count(after) > count(before) ? 'added' : 'full')
  }

  return (
    <>
      <div className="product">
        <div className={`gallery gallery--${Math.min(colour.photos.length, 4)}`} key={colour.id} role="group" aria-label="Photos" tabIndex={0}>
          {colour.photos.map((name, i) => (
            <Photo key={name} name={name} priority={i === 0} sizes="(min-width: 900px) 58vw, 100vw" alt={i === 0 ? `${product.name} in ${colour.name}` : `${product.name} in ${colour.name}, view ${i + 1}`} />
          ))}
        </div>

        <div className="buy">
          <p className="buy__crumbs"><Link to={`/shop?dept=${product.dept}`}>{product.dept}</Link> / <Link to={`/shop?type=${encodeURIComponent(product.type)}`}>{product.type}</Link></p>
          <h1>{product.name}</h1>
          <p className="buy__price">{taka(product.price)} {product.was && <s>{taka(product.was)}</s>}</p>
          <p className="buy__summary">{product.summary}</p>

          <fieldset>
            <legend>Colour: <b>{colour.name}</b></legend>
            <div className="buy__colours">
              {product.colours.map((c) => (
                <button key={c.id} type="button" aria-label={c.name} aria-pressed={c === colour} onClick={() => pickColour(c.id)}>
                  <img src={asset(`/photos/${c.photos[0]}-420.avif`)} alt="" width={64} height={80} />
                </button>
              ))}
            </div>
          </fieldset>

          {!single && (
            <fieldset aria-describedby={message === 'pick' ? 'pick-size' : undefined}>
              <legend>Size{size && <>: <b>{size}</b></>}</legend>
              <div className="buy__sizes">
                {product.sizes.map((s, i) => {
                  const none = (colour.stock[i] ?? 0) === 0
                  return (
                    <button key={s} type="button" aria-pressed={s === size} disabled={none} aria-label={none ? `${s}, sold out` : s} onClick={() => setSize(s)}>{s}</button>
                  )
                })}
              </div>
              {product.fit && <button type="button" className="link" onClick={() => setGuide(true)}>Size guide</button>}
            </fieldset>
          )}

          <div className="buy__actions">
            <button type="button" className="button button--wide" disabled={colourGone} onClick={add}>
              {soldOut ? 'Sold out' : colourGone ? `Sold out in ${colour.name}` : 'Add to bag'}
            </button>
            <WishButton product={product} label />
          </div>
          <p className={`buy__status ${message === 'pick' || message === 'full' ? 'is-error' : ''}`} role="status">
            {message === 'pick' && <span id="pick-size">Choose a size first.</span>}
            {message === 'full' && 'That is the most we can add of this one.'}
            {message === 'added' && <>Added. <Link to="/bag">Go to your bag</Link></>}
            {!message && soldOut && 'Every size has gone. Save it, or look at the pieces below.'}
            {!message && !soldOut && left !== null && left > 0 && left <= 3 && `Only ${left} left${single ? '' : ' in this size'}.`}
          </p>

          <dl className="buy__facts">
            <div><dt>Details</dt><dd><ul>{product.details.map((d) => <li key={d}>{d}</li>)}</ul></dd></div>
            <div><dt>Fabric</dt><dd>{product.fabric}</dd></div>
            <div><dt>Care</dt><dd>{product.care}</dd></div>
            <div><dt>Delivery</dt><dd>1 to 2 days in Dhaka, 3 to 5 days elsewhere. Free from {taka(FREE_DELIVERY_FROM)}.</dd></div>
          </dl>
        </div>
      </div>

      <section className="pairs" aria-labelledby="pairs-title">
        <h2 id="pairs-title">Goes with</h2>
        <div className="grid grid--three">
          {product.goesWith.map((slug) => <ProductCard key={slug} product={findProduct(slug)!} sizes="(min-width: 700px) 30vw, 50vw" />)}
        </div>
      </section>

      {product.fit && <Dialog open={guide} onClose={() => setGuide(false)} title="Size guide"><SizeGuide fit={product.fit} /></Dialog>}
    </>
  )
}

export function ProductPage() {
  const product = findProduct(useParams().slug)
  // The key gives each product fresh state when moving from one to another.
  return product ? <Details key={product.slug} product={product} /> : <NotFound />
}
