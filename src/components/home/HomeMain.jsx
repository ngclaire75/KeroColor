import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Cover from './Cover'
import Ribbon from './Ribbon'
import Method from './Method'
import Chroma from './Chroma'
import './Home.css'

export default function HomeMain({ ready }) {
  // Lazy images and late fonts shift the layout under the triggers, so
  // re-measure once things have settled.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    if (ready) requestAnimationFrame(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [ready])

  return (
    <main className="home">
      <Ribbon />
      <Cover ready={ready} />
      <Method />
      <Chroma />
    </main>
  )
}
