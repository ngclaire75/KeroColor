import Split from './Split'
import { Link } from 'react-router-dom'
import vo1 from '../../../images/vo1.webp'
import vo2 from '../../../images/vo2.webp'
import vo3 from '../../../images/vo3.webp'
import cherriesImg from '../../../images/cherries.webp'

const traits = [
  'Evokes passion, deep desire and romantic intensity',
  'Symbolises power, strength and bold authority',
  'Commands instant attention wherever it appears',
  'Energises the senses and ignites decisive action',
  'Radiates warmth, excitement and festive spirit',
  'Embodies courage, determination and primal force',
]

// Three columns, one photo each, with a single letter cut to the column's
// exact width. R and D sit under their photos, E above, so the word
// zig-zags down the spread and holds the same shape on a phone. Each glyph
// is stretched sideways (stretch) so it reaches its column's right edge.
const cols = [
  { ch: 'R', stretch: 1.24, img: vo1, alt: 'Model in a knitted scarf', pos: 'center 30%' },
  { ch: 'E', stretch: 1.42, img: vo2, alt: 'Model holding a teddy bear', pos: 'center 25%', flip: true },
  { ch: 'D', stretch: 1.18, img: vo3, alt: 'Model with a red hair clip', pos: 'center 25%' },
]

export default function Chroma() {
  return (
    <section className="ch">
      <div className="ch-top">
        <div className="ch-red">
          <span className="sr-only">Red</span>
          {cols.map((c) => (
            <div key={c.ch} className={`ch-col${c.flip ? ' ch-col--flip' : ''}`} style={{ '--stretch': c.stretch }}>
              <figure className="ch-ph">
                <img src={c.img} alt={c.alt} style={{ objectPosition: c.pos }} loading="lazy" decoding="async" />
              </figure>
              <span className="ch-mask" aria-hidden="true"><span className="ch-ltr"><span className="ch-glyph">{c.ch}</span></span></span>
            </div>
          ))}
        </div>

        <div className="ch-intro">
          {/* above the heading on desktop, just below it on mobile */}
          <img className="ch-cherry" src={cherriesImg} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <h2 className="ch-h">
            <Split text="The color of" />{' '}
            <em><Split text="passion, power" /></em>{' '}
            <Split text="& desire" />
          </h2>
          <p className="ch-lede">
            Red is one of the most emotionally charged colors in the spectrum.
            It stirs the senses, signals urgency, and radiates an energy that
            no other hue can replicate. From the blush of romance to the roar
            of revolution, red speaks before words ever can.
          </p>
          <Link to="/explore" className="ch-cta">Discover our moodboard</Link>
        </div>
      </div>

      <ul className="ch-traits">
        {traits.map((t) => (
          <li key={t} className="ch-trait">{t}</li>
        ))}
      </ul>
    </section>
  )
}
