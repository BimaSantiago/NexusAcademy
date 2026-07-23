import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { photo } from '../../shared/lib/photos'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

const fotos = [
  { keywords: 'classroom,blackboard', alt: 'Clase de cálculo frente al pizarrón' },
  { keywords: 'physics,laboratory', alt: 'Laboratorio de física con estudiantes' },
  { keywords: 'library,students', alt: 'Sesión de estudio grupal en la biblioteca' },
  { keywords: 'teacher,student', alt: 'Mentoría personalizada uno a uno' },
  { keywords: 'computer,lab', alt: 'Sala de cómputo para métodos numéricos' },
  { keywords: 'mathematics,competition', alt: 'Alumnos en un concurso de matemáticas' },
  { keywords: 'books,notes', alt: 'Guías y material de estudio impreso' },
  { keywords: 'graduation,students', alt: 'Ceremonia de graduación de egresados' },
]

export default function Galeria() {
  return (
    <Section
      id="galeria"
      eyebrow="// Portafolio"
      title="Galería / Portafolio"
      subtitle="Instalaciones, clases y proyectos que viven en nuestras aulas."
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {fotos.map((f, i) => (
          <Reveal key={f.keywords} variant="scale" delay={i * 60}>
            <Dialog>
              <DialogTrigger asChild>
                <figure className="surface card-glow group m-0 cursor-pointer overflow-hidden p-0">
                  <img
                    src={photo(f.keywords, 500, 400)}
                    alt={f.alt}
                    loading="lazy"
                    className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <figcaption className="p-3 text-center text-xs text-muted-foreground">
                    {f.alt}
                  </figcaption>
                </figure>
              </DialogTrigger>
              <DialogContent className="max-w-2xl overflow-hidden p-2">
                <DialogTitle className="sr-only">{f.alt}</DialogTitle>
                <DialogDescription className="sr-only">
                  Imagen ampliada de la galería de NexusAcademy: {f.alt}
                </DialogDescription>
                <img
                  src={photo(f.keywords, 1000, 750)}
                  alt={f.alt}
                  className="w-full rounded-lg object-contain"
                />
                <p className="p-2 text-center text-sm text-muted-foreground">
                  {f.alt}
                </p>
              </DialogContent>
            </Dialog>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <Reveal>
          <h3 className="mb-4 text-center font-heading text-xl font-semibold text-foreground">
            Video institucional
          </h3>
          <div className="surface glow overflow-hidden p-2">
            {/* ID de YouTube reemplazable por el video definitivo */}
            <iframe
              src="https://www.youtube-nocookie.com/embed/WUvTyaaNkzM"
              title="Video institucional de NexusAcademy: la esencia de las matemáticas"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-video w-full rounded-xl"
            ></iframe>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h3 className="mb-4 text-center font-heading text-xl font-semibold text-foreground">
            Clase muestra: Física
          </h3>
          <div className="surface glow overflow-hidden p-2">
            {/* ID de YouTube reemplazable por el video definitivo */}
            <iframe
              src="https://www.youtube-nocookie.com/embed/b1t41Q3xRM8"
              title="Clase muestra de física en NexusAcademy"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-video w-full rounded-xl"
            ></iframe>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
