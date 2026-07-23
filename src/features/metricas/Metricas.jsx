import Counter from '../../shared/ui/Counter'
import Reveal from '../../shared/ui/Reveal'

const metricas = [
  { to: 5000, prefix: '+', suffix: '', etiqueta: 'Estudiantes formados' },
  { to: 92, prefix: '', suffix: '%', etiqueta: 'Tasa de aprobación' },
  { to: 40, prefix: '', suffix: '+', etiqueta: 'Cursos de exactas' },
  { to: 15, prefix: '', suffix: '', etiqueta: 'Años de trayectoria' },
]

export default function Metricas() {
  return (
    <section className="relative overflow-hidden border-y border-primary/20 bg-primary/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-accent/15"
      />
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 px-6 py-14 md:grid-cols-4 md:divide-x md:divide-primary/20">
        {metricas.map((m, i) => (
          <Reveal
            key={m.etiqueta}
            delay={i * 100}
            className="px-4 text-center"
          >
            <p className="font-mono text-4xl font-bold text-foreground sm:text-5xl">
              <Counter to={m.to} prefix={m.prefix} suffix={m.suffix} />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{m.etiqueta}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
