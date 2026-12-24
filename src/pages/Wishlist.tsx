import { Link } from 'react-router'
import { ProductCard } from '../components/ProductCard'
import { findProduct } from '../data/products'
import { wishlist } from '../lib/bag'
import { useHydrated } from '../lib/persisted'

export function Wishlist() {
  const saved = wishlist.use()
  const ready = useHydrated()
  return (
    <div className="page">
      <h1>Saved pieces</h1>
      {!ready ? (
        <div className="skeleton" role="status" aria-label="Loading your saved pieces"><i /><i /></div>
      ) : saved.length ? (
        <>
          <p>Kept in this browser only. Nobody else can see them.</p>
          <div className="grid"><h2 className="sr-only">Your list</h2>{saved.map((slug) => <ProductCard key={slug} product={findProduct(slug)!} />)}</div>
        </>
      ) : (
        <div className="empty">
          <h2>Nothing saved yet</h2>
          <p>Tap the heart on any piece and it will wait for you here.</p>
          <Link className="button" to="/shop">Shop the collection</Link>
        </div>
      )}
    </div>
  )
}
