import Split from './Split'
import endorse1 from '../../../images/endorse1.webp'
import endorse2 from '../../../images/endorse2.webp'
import endorse3 from '../../../images/endorse3.webp'
import mirrorImg from '../../../images/mirror-lipstick.webp'

const steps = [
  {
    title: 'Discover',
    img: endorse1,
    pos: 'center 30%',
    body: 'Wander through images grouped by hue and let a shade find you before you even go looking for it.',
  },
  {
    title: 'Explore',
    img: endorse2,
    pos: 'center 25%',
    body: 'Step inside a single image to pull out the colors hiding in it and see how they balance one another.',
  },
  {
    title: 'Create',
    img: endorse3,
    pos: 'center 20%',
    body: 'Carry what you found into whatever you make next, whether that is a wardrobe, a brand, a canvas, or a bedroom wall.',
  },
]

export default function Method() {
  return (
    <section className="mt">
      <div className="mt-head">
        <h2 className="mt-h">
          <Split text="How we work together to build your perfect" />{' '}
          <em><Split text="color story." /></em>
          {/* desktop: the lipstick photo set inline, right after "story." */}
          <span className="mt-inline-pill" aria-hidden="true">
            <img src={mirrorImg} alt="" loading="lazy" decoding="async" />
          </span>
        </h2>
        <p className="mt-deck">
          A seamless journey to your dream palette, from the first spark of
          a shade to the room, brand or look you carry it into.
        </p>
        {/* mobile only: the lipstick pill, right-aligned under the deck */}
        <figure className="mt-pill">
          <img src={mirrorImg} alt="Model applying red lipstick with a hand mirror" loading="lazy" decoding="async" />
        </figure>
      </div>

      <div className="mt-grid">
        {steps.map((s, i) => (
          <article key={s.title} className={`mt-card mt-card--${i + 1}`}>
            <div className="mt-frame">
              <img src={s.img} alt={s.title} style={{ objectPosition: s.pos }} loading="lazy" decoding="async" />
            </div>
            <div className="mt-cap">
              <h3 className="mt-title"><Split text={s.title} chars /></h3>
              <p className="mt-body">{s.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
