import { Separator } from '@/components/ui/separator'

const navegacion = [
  { href: '#servicios', label: 'Programas' },
  { href: '#areas', label: 'Áreas' },
  { href: '#galeria', label: 'Galería' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#proceso', label: 'Inscripción' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
]

const redes = [
  { href: 'https://www.youtube.com', label: 'YouTube' },
  { href: 'https://www.instagram.com', label: 'Instagram' },
  { href: 'https://www.linkedin.com', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="relative mt-8 border-t bg-card/40 backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-heading text-lg font-extrabold">
            <span className="text-gradient">Nexus</span>
            <span className="text-foreground">Academy</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Escuela de matemáticas e ingeniería. Del pizarrón al código.
          </p>
        </div>

        <nav aria-label="Navegación del pie">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Explora
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {navegacion.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-foreground/80 transition-colors hover:text-primary"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Síguenos
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {redes.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 transition-colors hover:text-primary"
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Legal
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <a
                href="#aviso-privacidad"
                className="text-foreground/80 transition-colors hover:text-primary"
              >
                Aviso de Privacidad
              </a>
            </li>
            <li>
              <a
                href="#inicio"
                className="text-foreground/80 transition-colors hover:text-primary"
              >
                Volver al inicio
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Separator />
      <p className="px-6 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} NexusAcademy. Todos los derechos reservados.
      </p>
    </footer>
  )
}
