import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const bloques = [
  {
    titulo: 'Misión',
    simbolo: '∑',
    texto:
      'Hacer accesibles las matemáticas y la ingeniería mediante una enseñanza rigurosa e intuitiva que desarrolle el pensamiento crítico y la capacidad de resolver problemas.',
  },
  {
    titulo: 'Visión',
    simbolo: '∞',
    texto:
      'Ser la escuela de ciencias exactas de referencia en Latinoamérica, reconocida por formar personas que razonan, modelan y construyen con solidez.',
  },
  {
    titulo: 'Valores',
    simbolo: 'π',
    texto:
      'Rigor, curiosidad, honestidad intelectual y cercanía. Creemos en el esfuerzo sostenido y en celebrar el "¡ajá!" de entender de verdad.',
  },
]

const objetivos = [
  'Elevar el nivel de razonamiento cuantitativo de cada estudiante.',
  'Preparar con éxito para exámenes de admisión a ingeniería.',
  'Formar hábitos de estudio y disciplina matemática duraderos.',
  'Conectar la teoría con aplicaciones reales y con el código.',
]

export default function MisionVision() {
  return (
    <Section
      id="mision-vision"
      eyebrow="// Propósito"
      title="Misión, Visión y Valores"
      subtitle="Los principios que guían cada clase y cada decisión."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {bloques.map((b, i) => (
          <Reveal key={b.titulo} delay={i * 90}>
            <Card className="card-glow relative h-full overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute -right-6 -top-8 font-mono text-8xl font-bold text-primary/10"
              >
                {b.simbolo}
              </span>
              <CardHeader>
                <CardTitle className="text-xl">{b.titulo}</CardTitle>
                <CardDescription className="text-base">{b.texto}</CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="surface mx-auto mt-10 max-w-3xl p-8">
        <h3 className="font-heading text-xl font-semibold text-foreground">
          Nuestros objetivos
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {objetivos.map((o) => (
            <li key={o} className="flex items-start gap-3 text-muted-foreground">
              <span className="mt-1 font-mono text-primary">→</span>
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
