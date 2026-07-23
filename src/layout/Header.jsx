import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const enlaces = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Programas' },
  { href: '#areas', label: 'Áreas' },
  { href: '#galeria', label: 'Galería' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#sobre-nosotros', label: 'Nosotros' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [activo, setActivo] = useState('inicio')
  const [scrolled, setScrolled] = useState(false)
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const secciones = enlaces
      .map((e) => document.getElementById(e.href.slice(1)))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActivo(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    secciones.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b px-6 py-3 transition-all duration-300',
        scrolled
          ? 'border-border bg-background/80 shadow-lg shadow-primary/5 backdrop-blur-md'
          : 'border-transparent bg-background/40 backdrop-blur-sm',
      )}
    >
      <a
        href="#inicio"
        className="font-heading text-xl font-extrabold tracking-tight"
      >
        <span className="text-gradient glow">Nexus</span>
        <span className="text-foreground">Academy</span>
      </a>

      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls="menu-principal"
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        className="rounded-md p-1.5 text-foreground transition-colors hover:bg-primary/10 md:hidden"
      >
        {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <nav
        id="menu-principal"
        aria-label="Navegación principal"
        className={cn(
          'order-3 w-full md:order-none md:block md:w-auto',
          abierto ? 'block' : 'hidden',
        )}
      >
        <ul className="flex flex-col gap-1 text-sm md:flex-row md:flex-wrap md:items-center">
          {enlaces.map((e) => {
            const activa = activo === e.href.slice(1)
            return (
              <li key={e.href}>
                <a
                  href={e.href}
                  onClick={() => setAbierto(false)}
                  aria-current={activa ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-md px-3 py-1.5 transition-colors',
                    activa
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {activa && (
                    <span className="absolute inset-0 -z-10 rounded-md bg-primary/10 ring-1 ring-primary/20" />
                  )}
                  {e.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
