import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Counter from '../../shared/ui/Counter'
import { ParabolaPlot } from '../../shared/ui/MathFigures'

const simbolos = [
  { char: '∑', className: 'left-[6%] top-[18%] text-5xl', delay: '0s' },
  { char: 'π', className: 'hidden sm:block left-[14%] bottom-[14%] text-4xl', delay: '1.1s' },
  { char: '√', className: 'right-[10%] top-[12%] text-5xl', delay: '0.6s' },
  { char: '∫', className: 'hidden sm:block right-[18%] bottom-[20%] text-6xl', delay: '1.8s' },
  { char: '∞', className: 'hidden sm:block left-[44%] top-[8%] text-4xl', delay: '2.3s' },
  { char: 'θ', className: 'right-[42%] bottom-[10%] text-4xl', delay: '1.4s' },
  { char: '∂', className: 'hidden md:block left-[2%] bottom-[30%] text-4xl', delay: '2.8s' },
  { char: 'Δ', className: 'hidden md:block right-[4%] bottom-[38%] text-5xl', delay: '0.9s' },
  { char: 'λ', className: 'hidden md:block left-[30%] bottom-[6%] text-4xl', delay: '3.1s' },
  { char: 'φ', className: 'hidden md:block right-[30%] top-[10%] text-4xl', delay: '2.0s' },
]

const metricas = [
  { to: 5000, prefix: '+', suffix: '', etiqueta: 'estudiantes' },
  { to: 92, prefix: '', suffix: '%', etiqueta: 'aprobación' },
  { to: 15, prefix: '', suffix: ' años', etiqueta: 'de experiencia' },
]

export default function Inicio() {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-[80vh] max-w-5xl flex-wrap items-center justify-between gap-8 overflow-hidden px-6 py-16 sm:gap-10 sm:py-24 md:min-h-[88vh]"
    >
      {/* Glow radial dramático detrás del contenido */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 size-[36rem] rounded-full bg-primary/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 size-[28rem] rounded-full bg-accent/20 blur-[110px]"
      />

      {/* Símbolos matemáticos flotantes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        {simbolos.map((s) => (
          <span
            key={s.char}
            className={`animate-float absolute font-mono font-bold text-primary/20 ${s.className}`}
            style={{ animationDelay: s.delay }}
          >
            {s.char}
          </span>
        ))}
      </div>

      <div className="relative max-w-lg">
        <Badge
          variant="secondary"
          className="animate-fade-up mb-4 gap-1.5"
          style={{ animationDelay: '0s' }}
        >
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
          Inscripciones abiertas 2026
        </Badge>

        <span
          className="formula animate-fade-up mb-4 flex w-fit"
          style={{ animationDelay: '0.1s' }}
        >
          f(x) = ax² + bx + c
        </span>

        <h1
          className="animate-fade-up font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          style={{ animationDelay: '0.2s' }}
        >
          <span className="text-gradient">NexusAcademy</span>
        </h1>

        <p
          className="animate-fade-up mt-5 text-lg text-muted-foreground sm:text-xl"
          style={{ animationDelay: '0.3s' }}
        >
          Escuela de <strong className="text-foreground">matemáticas e ingeniería</strong>.
          Formamos pensamiento lógico, rigor analítico y capacidad para resolver
          problemas reales con herramientas cuantitativas.
        </p>

        <div
          className="animate-fade-up mt-7 flex flex-wrap gap-3"
          style={{ animationDelay: '0.4s' }}
        >
          <Button asChild size="lg" className="glow">
            <a href="#servicios">Ver programas</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contacto">Solicitar información</a>
          </Button>
        </div>

        <dl
          className="animate-fade-up mt-10 flex flex-wrap gap-x-8 gap-y-3"
          style={{ animationDelay: '0.5s' }}
        >
          {metricas.map((m) => (
            <div key={m.etiqueta}>
              <dt className="font-mono text-2xl font-bold text-primary">
                <Counter to={m.to} prefix={m.prefix} suffix={m.suffix} />
              </dt>
              <dd className="text-sm text-muted-foreground">{m.etiqueta}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        className="surface animate-fade-up glow relative mx-auto w-full max-w-xs p-6 text-primary sm:max-w-none sm:p-8"
        style={{ animationDelay: '0.3s' }}
      >
        <ParabolaPlot className="draw-svg h-44 w-full sm:h-48 sm:w-64" />
        <span className="formula animate-float absolute -right-3 -top-3 shadow-lg">
          y = x²
        </span>
        <span
          className="formula animate-float absolute -bottom-3 -left-3 shadow-lg"
          style={{ animationDelay: '1.5s' }}
        >
          dy/dx = 2x
        </span>
      </div>

      <div
        className="animate-fade-up w-full"
        style={{ animationDelay: '0.6s' }}
      >
        <p className="text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Con el respaldo de
        </p>
        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-semibold text-muted-foreground/70">
          {['UNAM', 'IPN', 'ITAM', 'CONACYT', 'OMM'].map((r) => (
            <li key={r} className="transition-colors hover:text-primary">
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
