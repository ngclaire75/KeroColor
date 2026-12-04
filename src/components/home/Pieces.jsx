import { Link } from 'react-router-dom'

// Plain underlined text link.
export function MagLink({ to, children }) {
  return <Link to={to} className="mag">{children}</Link>
}

// Plain full-colour photo in a clipping frame; the inner layer is oversized
// so the cover's parallax never shows an edge.
export function Figure({ src, alt, className = '', pos = 'center' }) {
  return (
    <figure className={`rv ${className}`.trim()}>
      <div className="rv-inner">
        <img src={src} alt={alt} style={{ objectPosition: pos }} decoding="async" />
      </div>
    </figure>
  )
}
