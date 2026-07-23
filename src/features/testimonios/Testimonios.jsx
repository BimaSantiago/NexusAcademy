import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { avatar } from '../../shared/lib/photos'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

const testimonios = [
  {
    nombre: 'María López',
    rol: 'Ingeniería Civil, UNAM',
    gender: 'women',
    foto: 68,
    aceptado: 'UNAM',
    texto: 'Llegué reprobando Cálculo y salí resolviendo integrales por gusto. La intuición lo cambió todo.',
  },
  {
    nombre: 'Jorge Ramírez',
    rol: 'Medalla Olimpiada de Matemáticas',
    gender: 'men',
    foto: 32,
    aceptado: 'OMM Nacional',
    texto: 'Los problemas retadores y las mentorías me prepararon para competir a nivel nacional.',
  },
  {
    nombre: 'Ana Torres',
    rol: 'Actuaría, egresada',
    gender: 'women',
    foto: 44,
    aceptado: 'ITAM',
    texto: 'Estadística y probabilidad dejaron de ser fórmulas sueltas: hoy modelo datos con seguridad.',
  },
  {
    nombre: 'Diego Herrera',
    rol: 'Ingeniería en Software, IPN',
    gender: 'men',
    foto: 75,
    aceptado: 'IPN',
    texto: 'Pasé del pizarrón al código: los métodos numéricos me abrieron la puerta a programar de verdad.',
  },
  {
    nombre: 'Sofía Bandera',
    rol: 'Física, egresada',
    gender: 'women',
    foto: 21,
    aceptado: 'UAM',
    texto: 'Entender la física desde el modelo y no la memoria me dio confianza para toda la carrera.',
  },
  {
    nombre: 'Luis Cabrera',
    rol: 'Admisión a Ingeniería',
    gender: 'men',
    foto: 51,
    aceptado: 'Tec de Monterrey',
    texto: 'Los simulacros cronometrados fueron clave: llegué al examen tranquilo y quedé en mi primera opción.',
  },
]

function iniciales(nombre) {
  return nombre
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Testimonios() {
  return (
    <Section
      id="testimonios"
      eyebrow="// Casos de éxito"
      title="Testimonios"
      subtitle="Historias reales de quienes pasaron por nuestras aulas."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonios.map((t, i) => (
          <Reveal key={t.nombre} delay={i * 90}>
            <Card className="card-glow relative h-full">
              <span
                aria-hidden="true"
                className="absolute right-4 top-2 font-heading text-6xl leading-none text-primary/15"
              >
                &rdquo;
              </span>
              <CardContent className="flex-1">
                <blockquote className="italic text-muted-foreground">
                  “{t.texto}”
                </blockquote>
              </CardContent>
              <CardFooter className="flex-wrap gap-3">
                <Avatar>
                  <AvatarImage
                    src={avatar(t.gender, t.foto)}
                    alt={`Retrato de ${t.nombre}`}
                    loading="lazy"
                  />
                  <AvatarFallback className="bg-primary/15 text-primary">
                    {iniciales(t.nombre)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <strong className="text-foreground">{t.nombre}</strong>
                  <span className="text-sm text-muted-foreground">{t.rol}</span>
                </div>
                <Badge variant="secondary" className="ml-auto">
                  Aceptado en {t.aceptado}
                </Badge>
              </CardFooter>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
