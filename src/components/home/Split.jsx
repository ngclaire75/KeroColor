import { Fragment } from 'react'

// Splits a string into masked words (and optionally chars) so GSAP / anime.js
// can slide each piece up out of its own clip box. Screen readers get the
// plain string; the split copy is hidden from them.
export default function Split({ text, chars = false, className = '' }) {
  const words = text.split(' ')
  return (
    <span className={`sp ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="sp-w">
              {chars
                ? <span className="sp-wi">{[...w].map((c, j) => <span className="sp-c" key={j}>{c}</span>)}</span>
                : <span className="sp-wi">{w}</span>}
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}

export const REDUCED =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const CAN_HOVER =
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
