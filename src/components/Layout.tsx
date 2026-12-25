import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router'
import { PORTFOLIO } from '../data/site'
import { bag, countItems, wishlist } from '../lib/bag'
import { pageMeta } from '../meta'
import { Logo } from './Logo'
import { ModeButton } from './ModeButton'

const links = [
  ['/shop?dept=Women', 'Women'],
  ['/shop?dept=Men', 'Men'],
  ['/shop?dept=Accessories', 'Accessories'],
  ['/lookbook', 'Lookbook'],
  ['/about', 'About'],
] as const

function SearchForm({ onDone }: { onDone: () => void }) {
  const navigate = useNavigate()
  return (
    <form
      className="search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        const q = String(new FormData(event.currentTarget).get('q') ?? '').trim()
        navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
        onDone()
      }}
    >
      <label htmlFor="site-search">What are you looking for?</label>
      <input id="site-search" name="q" type="search" placeholder="Try “red dress” or “linen”" autoComplete="off" autoFocus />
      <button type="submit" className="button">Search</button>
    </form>
  )
}

export function Layout() {
  const { pathname, search } = useLocation()
  const navigation = useNavigationType()
  const [panel, setPanel] = useState<'menu' | 'search' | null>(null)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  const items = countItems(bag.use())
  const saved = wishlist.use().length

  useEffect(() => setPanel(null), [pathname, search])

  useEffect(() => {
    document.title = pageMeta(pathname).title
    if (first.current) {
      first.current = false
      return
    }
    // Back and forward keep the browser's own scroll position.
    if (navigation !== 'POP') window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
    // Only a new page moves the focus. A filter changes the address too, but must leave the visitor where they are.
  }, [pathname])

  useEffect(() => {
    if (!panel) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setPanel(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel])

  const toggle = (name: 'menu' | 'search') => setPanel((open) => (open === name ? null : name))

  return (
    <div className={pathname === '/' ? 'site site--home' : 'site'}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="paar" aria-hidden="true" />
      <header className={panel ? 'header is-open' : 'header'}>
        <Link className="header__logo" to="/" aria-label="Nodipaar home"><Logo /></Link>
        <nav className="header__nav" aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={() => (pathname + search === to ? 'is-here' : '')}>{label}</NavLink>
          ))}
        </nav>
        <div className="header__tools">
          <ModeButton />
          <button type="button" aria-expanded={panel === 'search'} onClick={() => toggle('search')}>Search</button>
          <Link to="/wishlist" className="hide-small">Saved{saved > 0 && <b>{saved}</b>}</Link>
          <Link to="/bag" aria-label={`Bag, ${items} ${items === 1 ? 'item' : 'items'}`}>Bag{items > 0 && <b key={items}>{items}</b>}</Link>
          <button type="button" className="header__menu" aria-expanded={panel === 'menu'} onClick={() => toggle('menu')}>
            {panel === 'menu' ? 'Close' : 'Menu'}
          </button>
        </div>
        {panel === 'search' && <div className="panel"><SearchForm onDone={() => setPanel(null)} /></div>}
        {panel === 'menu' && (
          <nav className="panel panel--menu" aria-label="Menu">
            {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
            <Link to="/wishlist">Saved{saved > 0 && ` (${saved})`}</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        )}
      </header>

      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>

      <footer className="footer">
        <div className="footer__band" aria-hidden="true" />
        <div className="footer__grid">
          <Logo className="footer__logo" />
          <nav aria-label="Shop">
            <h2>Shop</h2>
            <Link to="/shop">Everything</Link>
            {links.slice(0, 3).map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
          <nav aria-label="Nodipaar">
            <h2>Nodipaar</h2>
            <Link to="/about">About</Link>
            <Link to="/lookbook">Lookbook</Link>
            <Link to="/contact">Contact and delivery</Link>
          </nav>
          <p className="footer__note">
            Nodipaar is not a real shop. Products, prices and stock are examples, and nothing here can be ordered.
          </p>
        </div>
        <p className="footer__credit">
          <a href={PORTFOLIO}>Demo store, designed and built by Shanjidul Hasan Rohan</a>
        </p>
      </footer>
    </div>
  )
}
