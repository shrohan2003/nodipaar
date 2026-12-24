import { Link } from 'react-router'
import { Look } from '../components/Look'
import { ProductCard } from '../components/ProductCard'
import { FAMILIES, findProduct, products } from '../data/products'

const edit = ['oversized-white-shirt', 'band-collar-shirt', 'bagan-sundress', 'kuasha-hoodie', 'kolka-tunic', 'chador-check-shawl', 'everyday-crew-tee', 'tan-flap-bag'].map(
  (slug) => findProduct(slug)!,
)

const bands = FAMILIES.map((family) => ({
  ...family,
  count: products.filter((p) => p.colours.some((c) => c.family === family.id)).length,
}))

export const Home = () => (
  <>
    <section className="hero">
      <div className="hero__text">
        <h1>Clothes from where the river meets the road</h1>
        <p className="hero__define">
          <b>paar</b> (পাড়) <i>noun</i>
          <span>1. The bank of a river.</span>
          <span>2. The woven border of a sari.</span>
        </p>
        <div className="hero__links">
          <Link className="button" to="/shop">Shop the collection</Link>
          <Link className="link" to="/products/kash-linen-sari">See the Kash sari</Link>
        </div>
      </div>
      <Look className="hero__photo" name="hero" ratio={1.5} sizes="(min-width: 900px) 56vw, 100vw" alt="A woman in a white embroidered sari and yellow blouse, standing against a pink wall" priority />
    </section>

    <section className="bands" aria-labelledby="bands-title">
      <h2 id="bands-title">Start with a colour</h2>
      <p>Each band is as wide as the number of pieces we have in it.</p>
      <ul>
        {bands.map((band) => (
          <li key={band.id} style={{ flexGrow: band.count, ['--c' as string]: band.hex }} className={['white', 'yellow', 'pink', 'grey'].includes(band.id) ? 'is-light' : ''}>
            <Link to={`/shop?colour=${band.id}`}>
              <span>{band.name}</span>
              <small>{band.count}<span className="sr-only"> pieces</span></small>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className="edit" aria-labelledby="edit-title">
      <div className="edit__head">
        <h2 id="edit-title">Eight to begin with</h2>
        <Link className="link" to="/shop">See all {products.length} pieces</Link>
      </div>
      <div className="edit__grid">
        {edit.map((product, i) => (
          <ProductCard key={product.slug} product={product} sizes={i === 0 || i === 5 ? '(min-width: 900px) 48vw, 100vw' : '(min-width: 900px) 24vw, 50vw'} />
        ))}
      </div>
    </section>

    <section className="invite">
      <Look name="marigold" ratio={1.5} sizes="(min-width: 900px) 42vw, 100vw" alt="A woman lying among bright orange and yellow marigolds" />
      <div>
        <h2>Six hours by the water</h2>
        <p>Fog at seven, office at ten, flowers at noon. The lookbook follows one day and shows what to wear for each part of it.</p>
        <Link className="button" to="/lookbook">Open the lookbook</Link>
      </div>
    </section>

    <section className="making">
      <Look name="rack" ratio={0.667} sizes="100vw" alt="Dresses, tunics and shirts from the collection on a rail" />
      <div className="making__text">
        <h2>Buy one good thing, wear it a hundred times</h2>
        <p>Every piece is planned to go with at least three others. Open any product to see its partners.</p>
        <Link className="link" to="/about">How we plan the clothes</Link>
      </div>
    </section>
  </>
)
