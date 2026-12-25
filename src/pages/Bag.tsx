import { Link } from 'react-router'
import { Look } from '../components/Look'
import { findColour, findProduct } from '../data/products'
import { bag, maxQty, setQty, totals } from '../lib/bag'
import { taka } from '../lib/money'
import { useHydrated } from '../lib/persisted'
import { asset } from '../lib/asset'

export function Bag() {
  const lines = bag.use()
  const ready = useHydrated()
  const sum = totals(lines)

  if (!ready) return <div className="page"><h1>Your bag</h1><div className="skeleton" role="status" aria-label="Loading your bag"><i /><i /></div></div>

  if (!lines.length) {
    return (
      <div className="page empty-page">
        <div>
          <h1>Your bag is empty</h1>
          <p>Not sure where to start? Pick a colour, or see how the pieces look together.</p>
          <Link className="button" to="/shop">Shop the collection</Link>
          <Link className="link" to="/lookbook">Open the lookbook</Link>
        </div>
        <Look name="shirt" ratio={1.5} sizes="(min-width: 900px) 40vw, 100vw" alt="A woman in a white oversized shirt and jeans, sitting on a box" />
      </div>
    )
  }

  return (
    <div className="page bag">
      <h1>Your bag</h1>
      <div className="bag__cols">
        <ul className="lines">
          {lines.map((line) => {
            const product = findProduct(line.slug)!
            const colour = findColour(product, line.colour)
            const limit = maxQty(line)
            const change = (qty: number) => bag.set(setQty(lines, line, qty))
            return (
              <li key={`${line.slug}-${line.colour}-${line.size}`}>
                <Link to={`/products/${line.slug}?colour=${line.colour}`} tabIndex={-1} aria-hidden="true">
                  <img src={asset(`/photos/${colour.photos[0]}-420.avif`)} alt="" width={120} height={150} />
                </Link>
                <div>
                  <h2><Link to={`/products/${line.slug}?colour=${line.colour}`}>{product.name}</Link></h2>
                  <p>{colour.name}{product.sizes.length > 1 && `, size ${line.size}`}</p>
                  <div className="qty" role="group" aria-label={`Quantity of ${product.name}`}>
                    <button type="button" aria-label="One less" onClick={() => change(line.qty - 1)}>−</button>
                    <output aria-live="polite">{line.qty}</output>
                    <button type="button" aria-label="One more" disabled={line.qty >= limit} onClick={() => change(line.qty + 1)}>+</button>
                  </div>
                  {line.qty >= limit && <p className="lines__limit">That is the most we can add.</p>}
                  <button type="button" className="link" onClick={() => change(0)}>Remove</button>
                </div>
                <b>{taka(product.price * line.qty)}</b>
              </li>
            )
          })}
        </ul>
        <aside className="summary" aria-label="Summary">
          <dl>
            <div><dt>Pieces</dt><dd>{taka(sum.subtotal)}</dd></div>
            <div><dt>Delivery in Dhaka</dt><dd>{sum.delivery ? taka(sum.delivery) : 'Free'}</dd></div>
            <div className="summary__total"><dt>Total</dt><dd>{taka(sum.total)}</dd></div>
          </dl>
          <p>{sum.untilFree ? `Add ${taka(sum.untilFree)} more for free delivery.` : 'Your delivery is free.'}</p>
          <Link className="button button--wide" to="/checkout">Go to checkout</Link>
        </aside>
      </div>
    </div>
  )
}
