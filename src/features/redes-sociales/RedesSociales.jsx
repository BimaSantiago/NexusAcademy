import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'

const redes = [
  {
    nombre: 'Facebook',
    url: 'https://facebook.com',
    seguidores: '24.5k seguidores',
    descripcion: 'Avisos, transmisiones en vivo y comunidad de estudiantes.',
    simbolo: 'f',
  },
  {
    nombre: 'Instagram',
    url: 'https://instagram.com',
    seguidores: '31.2k seguidores',
    descripcion: 'Retos matemáticos, reels de clase y vida en la academia.',
    simbolo: '◎',
  },
  {
    nombre: 'LinkedIn',
    url: 'https://linkedin.com',
    seguidores: '8.9k seguidores',
    descripcion: 'Historias de egresados, vacantes y vinculación profesional.',
    simbolo: 'in',
  },
  {
    nombre: 'YouTube',
    url: 'https://youtube.com',
    seguidores: '15.7k suscriptores',
    descripcion: 'Clases muestra, tutoriales y resolución de problemas.',
    simbolo: '▶',
  },
]

export default function RedesSociales() {
  return (
    <Section
      id="redes-sociales"
      eyebrow="// Comunidad"
      title="Redes Sociales"
      subtitle="Síguenos y únete a la comunidad de NexusAcademy."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {redes.map((r, i) => (
          <Reveal key={r.nombre} delay={i * 80}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <Card className="card-glow h-full text-center">
                <CardHeader>
                  <span
                    aria-hidden="true"
                    className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/15 font-mono text-lg font-bold text-primary"
                  >
                    {r.simbolo}
                  </span>
                  <CardTitle className="mt-2">{r.nombre}</CardTitle>
                  <CardDescription className="font-mono text-xs text-primary">
                    {r.seguidores}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {r.descripcion}
                </CardContent>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
