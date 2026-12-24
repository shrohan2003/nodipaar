import { useState } from 'react'
import { Link } from 'react-router'
import { findColour, totalStock, type Family, type Product } from '../data/products'
import { taka } from '../lib/money'
import { Photo } from './Photo'
import { WishButton } from './WishButton'

interface Props {
  product: Product
  sizes?: string
  priority?: boolean
  /** Shows the colour the visitor filtered by, instead of the first one. */
  family?: Family[]
}

const GRID = '(min-width: 1100px) 24vw, (min-width: 700px) 33vw, 50vw'

export function ProductCard({ product, sizes = GRID, priority, family = [] }: Props) {
  const preferred = product.colours.find((c) => family.includes(c.family))?.id
  const [picked, setPicked] = useState<string>()
  const colour = findColour(product, picked ?? preferred)
  const soldOut = totalStock(product) === 0
  const href = `/products/${product.slug}${colour === product.colours[0] ? '' : `?colour=${colour.id}`}`
  const second = colour.photos[1]

  return (
    <article className="card">
      <div className="card__media">
        <Link to={href} tabIndex={-1} aria-hidden="true">
          <Photo key={colour.id} name={colour.photos[0]!} alt="" sizes={sizes} priority={priority} />
          {second && <Photo key={second} className="card__second" name={second} alt="" sizes={sizes} />}
        </Link>
        {(soldOut || product.was) && <span className="card__flag">{soldOut ? 'Sold out' : 'Reduced'}</span>}
        <WishButton product={product} />
      </div>
      <h3 className="card__name">
        <Link to={href}>{product.name}</Link>
      </h3>
      <p className="card__price">
        {taka(product.price)} {product.was && <s>{taka(product.was)}</s>}
      </p>
      {product.colours.length > 1 && (
        <div className="card__colours" role="group" aria-label={`Colours of ${product.name}`}>
          {product.colours.map((c) => (
            <button
              key={c.id}
              type="button"
              className="dot"
              style={{ background: c.hex }}
              aria-label={c.name}
              aria-pressed={c === colour}
              onClick={() => setPicked(c.id)}
            />
          ))}
        </div>
      )}
    </article>
  )
}
