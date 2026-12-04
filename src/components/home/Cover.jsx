import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'
import Split, { REDUCED } from './Split'
import { MagLink, Figure } from './Pieces'
import model2 from '../../../images/model2.webp'
import model1 from '../../../images/model1.webp'
import eyesImg from '../../../images/red-eyes.webp'

const CYCLE = ['you', 'boldly', 'softly', 'deeply']

export default function Cover({ ready }) {
  const cycleRef = useRef(null)

  // "color that moves ___" — the last word rolls through moods (anime.js).
  useEffect(() => {
    if (!ready || REDUCED) return
    const el = cycleRef.current
    let i = 0
    let timer = 0
    let alive = true
    const paint = (word) => {
      el.innerHTML = [...word].map((c) => `<span class="cv-cc"><span>${c}</span></span>`).join('')
      return el.querySelectorAll('.cv-cc > span')
    }
    const next = () => {
      if (!alive) return
      animate(el.querySelectorAll('.cv-cc > span'), {
        translateY: ['0%', '-110%'], duration: 520, delay: stagger(35), ease: 'inExpo',
        onComplete: () => {
          if (!alive) return
          i = (i + 1) % CYCLE.length
          const chars = paint(CYCLE[i])
          animate(chars, { translateY: ['110%', '0%'], duration: 900, delay: stagger(45), ease: 'outExpo' })
          timer = setTimeout(next, 2600)
        },
      })
    }
    timer = setTimeout(next, 3400)
    return () => { alive = false; clearTimeout(timer) }
  }, [ready])

  return (
    <section className="cv">

      <Figure src={model2} alt="Model in red ribbon" className="cv-fig cv-fig--a" pos="center 30%" />

      <h1 className="cv-title">
        <span className="sr-only">Color that moves you</span>
        <span className="cv-l cv-l1" aria-hidden="true"><Split text="Color" chars /></span>
        <span className="cv-l cv-l2" aria-hidden="true">
          <em><Split text="that moves" chars /></em>
          <span className="cv-cycle-clip"><span className="cv-cycle" ref={cycleRef}>
            {[...CYCLE[0]].map((c, i) => <span className="cv-cc" key={i}><span>{c}</span></span>)}
          </span></span>
        </span>
      </h1>

      <div className="cv-deck">
        <p>
          If you love bold palettes, expressive art, and colors with a story
          to tell. You&rsquo;re in the right place and we&rsquo;re happy to deliver.
        </p>
        <MagLink to="/palette">view palettes now</MagLink>
      </div>

      {/* under the deck on desktop; above the photo row on mobile */}
      <figure className="cv-pill">
        <img src={eyesImg} alt="Model with red eyeshadow" decoding="async" />
      </figure>

      <Figure src={model1} alt="Model with cherry clip" className="cv-fig cv-fig--b" pos="center 35%" />
    </section>
  )
}
