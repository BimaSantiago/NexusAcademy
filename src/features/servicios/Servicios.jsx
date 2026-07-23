import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { photo } from '../../shared/lib/photos'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const variantePorModalidad = {
  Online: 'default',
  Híbrida: 'secondary',
  Presencial: 'outline',
}

const programas = [
  { nombre: 'Cálculo Diferencial e Integral', area: 'Análisis', duracion: '5 meses', modalidad: 'Online' },
  { nombre: 'Álgebra Lineal Aplicada', area: 'Álgebra', duracion: '4 meses', modalidad: 'Híbrida' },
  { nombre: 'Estadística y Probabilidad', area: 'Datos', duracion: '4 meses', modalidad: 'Online' },
  { nombre: 'Física para Ingeniería', area: 'Física', duracion: '6 meses', modalidad: 'Presencial' },
  { nombre: 'Métodos Numéricos con Python', area: 'Cómputo', duracion: '5 meses', modalidad: 'Online' },
  { nombre: 'Taller de Admisión a Ingeniería', area: 'Admisión', duracion: '3 meses', modalidad: 'Híbrida' },
]

const modulos = [
  {
    titulo: 'Cálculo Avanzado',
    keywords: 'calculus,mathematics',
    alt: 'Ecuaciones de cálculo escritas en un pizarrón',
    temas: ['Límites y continuidad', 'Derivadas y aplicaciones', 'Integrales y series', 'Ecuaciones diferenciales'],
  },
  {
    titulo: 'Física Clásica',
    keywords: 'physics,science',
    alt: 'Experimento de física en un laboratorio',
    temas: ['Cinemática y dinámica', 'Trabajo y energía', 'Electromagnetismo', 'Laboratorio aplicado'],
  },
  {
    titulo: 'Talleres de Admisión',
    keywords: 'exam,study',
    alt: 'Estudiante resolviendo un examen escrito',
    temas: ['Razonamiento matemático', 'Simulacros cronometrados', 'Estrategias de examen', 'Retroalimentación 1 a 1'],
  },
]

export default function Servicios() {
  return (
    <Section
      id="servicios"
      eyebrow="// Programas"
      title="Servicios / Programas"
      subtitle="Rutas de formación en ciencias exactas e ingeniería."
    >
      <Reveal className="surface card-glow mx-auto max-w-4xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Programa</TableHead>
              <TableHead>Área</TableHead>
              <TableHead>Duración</TableHead>
              <TableHead>Modalidad</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {programas.map((p) => (
              <TableRow key={p.nombre}>
                <TableCell className="font-medium">{p.nombre}</TableCell>
                <TableCell>{p.area}</TableCell>
                <TableCell>{p.duracion}</TableCell>
                <TableCell>
                  <Badge variant={variantePorModalidad[p.modalidad]}>
                    {p.modalidad}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {modulos.map((m, i) => (
          <Reveal key={m.titulo} delay={i * 90}>
            <Card className="card-glow h-full overflow-hidden pt-0">
              <img
                src={photo(m.keywords, 400, 240)}
                alt={m.alt}
                loading="lazy"
                className="aspect-[5/3] w-full object-cover"
              />
              <CardHeader>
                <CardTitle className="text-lg">{m.titulo}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2 text-sm">
                  {m.temas.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-muted-foreground">
                      <span className="mt-0.5 font-mono text-primary">›</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
