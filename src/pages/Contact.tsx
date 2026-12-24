import { useState } from 'react'
import { DELIVERY, FREE_DELIVERY_FROM } from '../lib/bag'
import { taka } from '../lib/money'
import { PORTFOLIO_CONTACT } from '../data/site'

const questions = [
  ['How long does delivery take?', `One to two days inside Dhaka for ${taka(DELIVERY.dhaka)}, three to five days elsewhere for ${taka(DELIVERY.outside)}. Orders from ${taka(FREE_DELIVERY_FROM)} travel free.`],
  ['Can I exchange a size?', 'In a real store, yes: within seven days, unworn and with the tag on. The size guide on each product page helps you avoid it.'],
  ['Do you take custom orders?', 'Not here, but the person who built this store takes custom websites.'],
]

export function Contact() {
  const [text, setText] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  return (
    <div className="page contact">
      <h1>Contact and delivery</h1>
      <div className="contact__cols">
        <div>
          {questions.map(([q, a]) => <details key={q} open={q === questions[0]![0]}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
        <form noValidate onSubmit={(e) => { e.preventDefault(); setState(text.trim().length < 10 ? 'error' : 'done') }}>
          <h2>Write to us</h2>
          {state === 'done' ? (
            <div role="status">
              <p>Your message was not sent: this is a demo store with nobody behind the counter. If you want to talk to the person who built it, use the button below.</p>
              <a className="button" href={PORTFOLIO_CONTACT}>Contact Rohan</a>
              <button type="button" className="link" onClick={() => { setText(''); setState('idle') }}>Write another message</button>
            </div>
          ) : (
            <>
              <div className="field">
                <label htmlFor="message">Your message</label>
                <textarea id="message" rows={6} value={text} aria-invalid={state === 'error'} aria-describedby={state === 'error' ? 'message-error' : undefined} onChange={(e) => { setText(e.target.value); setState('idle') }} />
                {state === 'error' && <em id="message-error">Write at least a short sentence.</em>}
              </div>
              <button type="submit" className="button">Send message</button>
            </>
          )}
        </form>
      </div>
    </div>
  )
}
