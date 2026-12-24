import { Link } from 'react-router'
import { Look } from '../components/Look'
import { findProduct } from '../data/products'
import { taka } from '../lib/money'

const looks = [
  { time: '7:00', name: 'hoodie', ratio: 1.5, alt: 'A man in a pale grey hoodie and joggers, sitting on a stool', title: 'Before the fog lifts', text: 'Hood up, hands around a cup of tea.', wear: ['kuasha-hoodie', 'dour-runners'] },
  { time: '8:30', name: 'knit', ratio: 0.667, alt: 'A woman in a cream mock-neck knit, looking towards the light', title: 'First sun on the wall', text: 'A knit that is enough on its own.', wear: ['mock-neck-knit', 'tie-waist-trousers'] },
  { time: '10:00', name: 'chore', ratio: 1.5, alt: 'A linen work jacket over a grey sweatshirt and jeans', title: 'On the way to work', text: 'Pockets for keys, a phone and a notebook.', wear: ['workshop-jacket', 'everyday-crew-tee'] },
  { time: '11:30', name: 'stripe', ratio: 1.5, alt: 'A woman in a striped t-shirt and olive trousers, resting on the floor of a studio', title: 'Between two meetings', text: 'A soft tie waist: nothing to adjust.', wear: ['tie-waist-trousers', 'khal-canvas-shoes'] },
  { time: '12:00', name: 'pink', ratio: 0.667, alt: 'A man in a white band-collar shirt against a hot pink wall', title: 'Noon, no shade', text: 'The loosest weave we could find.', wear: ['band-collar-shirt', 'jhilik-sunglasses'] },
  { time: '1:00', name: 'hero', ratio: 1.5, alt: 'A woman in a white embroidered sari and a yellow blouse', title: 'Lunch that lasts all afternoon', text: 'The sari does the talking.', wear: ['kash-linen-sari', 'check-box-bag'] },
]

export const Lookbook = () => (
  <div className="lookbook">
    <header>
      <h1>Six hours by the water</h1>
      <p>One day, seven in the morning until one in the afternoon. Each picture comes with two pieces to start from.</p>
    </header>
    {looks.map((look) => (
      <section key={look.name} className={look.ratio < 1 ? 'look look--wide' : 'look'}>
        <Look name={look.name} ratio={look.ratio} alt={look.alt} sizes={look.ratio < 1 ? '100vw' : '(min-width: 900px) 50vw, 100vw'} priority={look === looks[0]} />
        <div className="look__text">
          <p className="look__time">{look.time}</p>
          <h2>{look.title}</h2>
          <p>{look.text}</p>
          <ul>
            {look.wear.map((slug) => {
              const p = findProduct(slug)!
              return <li key={slug}><Link to={`/products/${slug}`}>{p.name}</Link><span>{taka(p.price)}</span></li>
            })}
          </ul>
        </div>
      </section>
    ))}
  </div>
)
