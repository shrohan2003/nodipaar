import type { Product } from '../data/products'
import { toggleWish, wishlist } from '../lib/bag'

export function WishButton({ product, label }: { product: Product; label?: boolean }) {
  const saved = wishlist.use().includes(product.slug)
  return (
    <button
      type="button"
      className={label ? 'wish wish--label' : 'wish'}
      aria-pressed={saved}
      aria-label={label ? undefined : `Save ${product.name}`}
      onClick={() => toggleWish(product)}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M12 20.3 4.3 12.6a4.8 4.8 0 0 1 6.8-6.8l.9.9.9-.9a4.8 4.8 0 0 1 6.8 6.8z" />
      </svg>
      {label && (saved ? 'Saved' : 'Save for later')}
    </button>
  )
}
