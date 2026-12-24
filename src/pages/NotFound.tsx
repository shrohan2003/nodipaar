import { Link } from 'react-router'
import { Look } from '../components/Look'

export const NotFound = () => (
  <div className="page empty-page">
    <div>
      <p className="lost" aria-hidden="true">404</p>
      <h1>This page went down the river</h1>
      <p>The address may be old or mistyped. Everything we have is still in the shop.</p>
      <Link className="button" to="/shop">Shop the collection</Link>
      <Link className="link" to="/">Go to the home page</Link>
    </div>
    <Look name="marigold" ratio={1.5} sizes="(min-width: 900px) 40vw, 100vw" alt="A woman lying among marigolds" />
  </div>
)
