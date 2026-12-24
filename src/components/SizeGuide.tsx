import { useState } from 'react'
import type { Fit } from '../data/products'
import { sizeGuide, suggestSize } from '../data/sizes'

const toInches = (cm: number) => (cm / 2.54).toFixed(1)

export function SizeGuide({ fit }: { fit: Fit }) {
  const [inches, setInches] = useState(false)
  const [value, setValue] = useState('')
  const guide = sizeGuide[fit]
  const cm = Number(value) * (inches ? 2.54 : 1)
  const size = value ? suggestSize(fit, cm) : null
  const main = guide.columns[0]!.toLowerCase()

  return (
    <div className="guide">
      <h2>Size guide</h2>
      <div className="segment" role="group" aria-label="Units">
        <button type="button" aria-pressed={!inches} onClick={() => setInches(false)}>Centimetres</button>
        <button type="button" aria-pressed={inches} onClick={() => setInches(true)}>Inches</button>
      </div>
      <table>
        <thead>
          <tr><th scope="col">Size</th>{guide.columns.map((c) => <th scope="col" key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {guide.rows.map(([name, ...numbers]) => (
            <tr key={name} className={name === size ? 'is-match' : undefined}>
              <th scope="row">{name}</th>
              {numbers.map((n, i) => <td key={i}>{inches ? toInches(n) : n}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <label className="field">
        <span>Your {main} in {inches ? 'inches' : 'centimetres'}</span>
        <input inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value.replace(/[^\d.]/g, ''))} />
      </label>
      <p className="guide__result" aria-live="polite">
        {!value ? guide.tip : size ? `Size ${size} should fit you. Between two sizes? Take the larger one.` : 'That is outside our sizes. Please check the number and the unit.'}
      </p>
    </div>
  )
}
