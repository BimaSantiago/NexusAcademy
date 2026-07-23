import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'

const pasos = [
  {
    titulo: 'Diagnóstico gratuito',
    texto: 'Agenda una evaluación inicial para medir tu nivel y detectar áreas de oportunidad.',
  },
  {
    titulo: 'Elige tu plan y curso',
    texto: 'Con base en el diagnóstico, definimos juntos la ruta y el plan que más te conviene.',
  },
  {
    titulo: 'Formaliza tu inscripción',
    texto: 'Completa el registro y tu primer pago. Recibes acceso a la plataforma y materiales.',
  },
  {
    titulo: 'Comienza a estudiar',
    texto: 'Inicias clases con tu docente asignado y tu calendario de mentorías.',
  },
  {
    titulo: 'Da seguimiento y avanza',
    texto: 'Revisamos tu progreso con reportes periódicos y ajustamos el plan si hace falta.',
  },
]

export default function Proceso() {
  return (
    <Section
      id="proceso"
      eyebrow="// Inscripción"
      title="Proceso de Inscripción"
      subtitle="Cinco pasos sencillos para empezar a estudiar con nosotros."
    >
      <ol className="mx-auto flex max-w-2xl flex-col gap-8">
        {pasos.map((p, i) => (
          <Reveal as="li" key={p.titulo} variant="left" delay={i * 90} className="flex gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 font-mono text-sm font-bold text-primary">
              {i + 1}
            </span>
            <div>
              <h3 className="font-heading font-semibold text-foreground">{p.titulo}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.texto}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
