import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { REDUCED } from './Split'

gsap.registerPlugin(ScrollTrigger)

const PHRASES = [
  ['Get your free color guide', 'sans'],
  ['analyze colors now', 'serif'],
  ['Explore palettes', 'sans'],
  ['find your shade', 'serif'],
]

// Straight marquee, white on a black→red→white band. Drifts on its own; scrolling
// throws it faster in the direction you scroll, then it eases back.
export default function Ribbon() {
  const trackRef = useRef(null)

  useEffect(() => {
    if (REDUCED) return
    const track = trackRef.current
    let half = track.scrollWidth / 2
    let x = 0
    let dir = 1
    let boost = 0
    const base = 70 // px per second

    const ro = new ResizeObserver(() => { half = track.scrollWidth / 2 })
    ro.observe(track)

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity()
        dir = self.direction
        boost = gsap.utils.clamp(-1400, 1400, v * 0.9)
      },
    })

    const tick = (_, dtMs) => {
      const dt = Math.min(dtMs / 1000, 0.05)
      x -= (base * dir + boost) * dt
      boost *= Math.pow(0.04, dt)
      if (x <= -half) x += half
      if (x > 0) x -= half
      track.style.transform = `translate3d(${x}px,0,0)`
    }
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); st.kill(); ro.disconnect() }
  }, [])

  const run = PHRASES.concat(PHRASES).map(([t, f], i) => (
    <span key={i} className={`rb-item rb-item--${f}`}>{t}</span>
  ))

  return (
    <div className="rb" role="marquee" aria-label="Get your free color guide, analyze colors now, explore palettes">
      <div className="rb-track" ref={trackRef} aria-hidden="true">
        <div className="rb-set">{run}</div>
        <div className="rb-set">{run}</div>
      </div>
    </div>
  )
}
