import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Dialog } from '../components/Dialog'
import { TemplateMessage } from '../components/TemplateMessage'
import { findColour, findProduct } from '../data/products'
import { bag, DELIVERY, totals, type DeliveryZone } from '../lib/bag'
import { taka } from '../lib/money'
import { useHydrated } from '../lib/persisted'
import { validate, type CheckoutForm, type Errors } from '../lib/validate'
import { asset } from '../lib/asset'

const blank: CheckoutForm = { name: '', phone: '', email: '', address: '', area: '' }
const fields: [keyof CheckoutForm, string, { type?: string; autoComplete: string; optional?: boolean }][] = [
  ['name', 'Full name', { autoComplete: 'name' }],
  ['phone', 'Mobile number', { type: 'tel', autoComplete: 'tel' }],
  ['email', 'Email', { type: 'email', autoComplete: 'email', optional: true }],
  ['address', 'Address', { autoComplete: 'street-address' }],
  ['area', 'City or district', { autoComplete: 'address-level2' }],
]

export function Checkout() {
  const lines = bag.use()
  const ready = useHydrated()
  const navigate = useNavigate()
  const formRef = useRef<HTMLFormElement>(null)
  // The form lives in this component only. It is never stored or sent.
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
  const [zone, setZone] = useState<DeliveryZone>('dhaka')
  const [payment, setPayment] = useState('cash')
  const [done, setDone] = useState(false)
  const sum = totals(lines, zone)

  if (!ready) return <div className="page"><h1>Checkout</h1><div className="skeleton" role="status" aria-label="Loading checkout"><i /><i /></div></div>
  if (!lines.length) {
    return (
      <div className="page empty">
        <h1>There is nothing to check out</h1>
        <p>Add a piece to your bag first, then come back.</p>
        <Link className="button" to="/shop">Shop the collection</Link>
      </div>
    )
  }

  const change = (key: keyof CheckoutForm, value: string) => {
    const next = { ...form, [key]: value }
    setForm(next)
    if (tried) setErrors(validate(next))
  }

  const confirm = (event: React.FormEvent) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    setTried(true)
    const firstBad = fields.find(([key]) => found[key])
    if (firstBad) formRef.current?.querySelector<HTMLInputElement>(`[name="${firstBad[0]}"]`)?.focus()
    else setDone(true)
  }

  return (
    <div className="page checkout">
      <h1>Checkout</h1>
      <p className="checkout__note">This is a demo. Use made-up details if you like: nothing you type is sent or saved.</p>
      <form ref={formRef} className="bag__cols" noValidate onSubmit={confirm}>
        <div>
          <fieldset>
            <legend>Where should it go?</legend>
            {fields.map(([key, label, { type = 'text', autoComplete, optional }]) => (
              <div key={key} className={`field field--${key}`}>
                <label htmlFor={key}>{label}{optional && <small> (optional)</small>}</label>
                <input
                  id={key} name={key} type={type} autoComplete={autoComplete} value={form[key]}
                  aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined}
                  onChange={(e) => change(key, e.target.value)}
                />
                {errors[key] && <em id={`${key}-error`}>{errors[key]}</em>}
              </div>
            ))}
          </fieldset>
          <fieldset className="choices">
            <legend>Delivery</legend>
            <label><input type="radio" name="zone" checked={zone === 'dhaka'} onChange={() => setZone('dhaka')} /><span>Inside Dhaka<small>1 to 2 days</small></span><b>{sum.untilFree ? taka(DELIVERY.dhaka) : 'Free'}</b></label>
            <label><input type="radio" name="zone" checked={zone === 'outside'} onChange={() => setZone('outside')} /><span>Outside Dhaka<small>3 to 5 days</small></span><b>{sum.untilFree ? taka(DELIVERY.outside) : 'Free'}</b></label>
          </fieldset>
          <fieldset className="choices">
            <legend>Payment</legend>
            <label><input type="radio" name="payment" checked={payment === 'cash'} onChange={() => setPayment('cash')} /><span>Cash on delivery<small>Pay when the parcel arrives</small></span></label>
            <label><input type="radio" name="payment" checked={payment === 'mobile'} onChange={() => setPayment('mobile')} /><span>Mobile banking<small>A real store would open the payment app here</small></span></label>
          </fieldset>
        </div>
        <aside className="summary" aria-label="Your order">
          <ul className="summary__lines">
            {lines.map((l) => {
              const product = findProduct(l.slug)!
              return (
                <li key={`${l.slug}-${l.colour}-${l.size}`}>
                  <img src={asset(`/photos/${findColour(product, l.colour).photos[0]}-420.avif`)} alt="" width={56} height={70} />
                  <span>{product.name}<small>{findColour(product, l.colour).name}{product.sizes.length > 1 && `, ${l.size}`} × {l.qty}</small></span>
                  <b>{taka(product.price * l.qty)}</b>
                </li>
              )
            })}
          </ul>
          <dl>
            <div><dt>Pieces</dt><dd>{taka(sum.subtotal)}</dd></div>
            <div><dt>Delivery</dt><dd>{sum.delivery ? taka(sum.delivery) : 'Free'}</dd></div>
            <div className="summary__total"><dt>Total</dt><dd>{taka(sum.total)}</dd></div>
          </dl>
          <button type="submit" className="button button--wide">Confirm order</button>
          {Object.keys(errors).length > 0 && <p className="is-error" role="alert">Please fix the marked fields.</p>}
        </aside>
      </form>
      <Dialog open={done} onClose={() => setDone(false)} title="This is a template" className="dialog--template">
        <TemplateMessage onContinue={() => { setDone(false); navigate('/shop') }} />
      </Dialog>
    </div>
  )
}
