import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const areas = [
  {
    titulo: 'Álgebra y Cálculo',
    formula: '∫ f(x) dx',
    desc: 'Límites, derivadas, integrales y series como base del análisis.',
  },
  {
    titulo: 'Geometría y Trigonometría',
    formula: 'a² + b² = c²',
    desc: 'Razonamiento espacial, funciones trigonométricas y vectores.',
  },
  {
    titulo: 'Probabilidad y Estadística',
    formula: 'σ = √(Σ(x−μ)²/n)',
    desc: 'Modelos de datos, inferencia y toma de decisiones bajo incertidumbre.',
  },
  {
    titulo: 'Física para Ingeniería',
    formula: 'F = m·a',
    desc: 'Mecánica, electromagnetismo y su aplicación en el diseño.',
  },
  {
    titulo: 'Métodos Numéricos',
    formula: 'xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)',
    desc: 'Aproximación, error y algoritmos para resolver lo que no es exacto.',
  },
  {
    titulo: 'Álgebra Lineal',
    formula: 'A·x = b',
    desc: 'Matrices, transformaciones y sistemas al servicio del cómputo.',
  },
]

export default function Areas() {
  return (
    <Section
      id="areas"
      eyebrow="// Áreas"
      title="Áreas de Conocimiento"
      subtitle="Los pilares cuantitativos que trabajamos en cada programa."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a, i) => (
          <Reveal key={a.titulo} variant="scale" delay={i * 80}>
            <Card className="card-glow h-full">
              <CardHeader>
                <span className="formula w-fit">{a.formula}</span>
                <CardTitle className="mt-2 text-lg">{a.titulo}</CardTitle>
                <CardDescription>{a.desc}</CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
