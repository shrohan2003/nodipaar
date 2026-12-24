import { PORTFOLIO_CONTACT } from '../data/site'

/** Shown instead of placing an order. */
export const TemplateMessage = ({ onContinue }: { onContinue: () => void }) => (
  <div className="template">
    <div className="template__band" aria-hidden="true" />
    <h2>This is just a template. You can have one made for your company.</h2>
    <p>No order was placed, and nothing you typed was sent or saved. Your bag is still here if you want to keep looking around.</p>
    <div className="template__actions">
      <a className="button" href={PORTFOLIO_CONTACT}>Ask for a store like this</a>
      <button type="button" className="link" onClick={onContinue}>Continue browsing</button>
    </div>
  </div>
)
