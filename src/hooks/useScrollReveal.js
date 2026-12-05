import { useEffect, useRef, useState } from 'react'
function shouldRevealImmediately() {
  if (typeof window === 'undefined') return false
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  return Boolean(prefersReducedMotion) || typeof IntersectionObserver === 'undefined'
}
export function useScrollReveal({ threshold = 0.1, enabled = true } = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => !enabled || shouldRevealImmediately())
  useEffect(() => {
    if (!enabled || visible) return undefined
    const element = ref.current
    if (!element) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold,
      },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, enabled, visible])
  return [ref, visible]
}
