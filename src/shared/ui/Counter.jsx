import { useEffect, useRef, useState } from 'react'

const prefiereReducir = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function formatear(n) {
  return Math.round(n).toLocaleString('es-MX')
}

export default function Counter({
  to,
  prefix = '',
  suffix = '',
  duration = 1600,
  className,
}) {
  const ref = useRef(null)
  const [valor, setValor] = useState(() => (prefiereReducir() ? to : 0))

  useEffect(() => {
    const el = ref.current
    if (!el || prefiereReducir()) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        const inicio = performance.now()
        let raf = 0
        const tick = (ahora) => {
          const t = Math.min((ahora - inicio) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          setValor(to * eased)
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [to, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatear(valor)}
      {suffix}
    </span>
  )
}
