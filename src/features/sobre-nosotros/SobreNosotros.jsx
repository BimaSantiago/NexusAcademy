import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { photo } from '../../shared/lib/photos'

const valores = [
  'Rigor: cada afirmación se demuestra.',
  'Intuición antes que memorización.',
  'Aprender resolviendo problemas reales.',
  'Del pizarrón al código.',
]

const hitos = [
  { año: '2010', texto: 'Nacemos como un círculo de estudio para olimpiadas de matemáticas.' },
  { año: '2014', texto: 'Abrimos nuestro primer centro presencial y lanzamos cursos de cálculo.' },
  { año: '2018', texto: 'Sumamos física e ingeniería y estrenamos plataforma en línea.' },
  { año: '2023', texto: 'Superamos los 5,000 estudiantes formados en toda Latinoamérica.' },
]

const metodologia = [
  { titulo: 'Diagnóstico', texto: 'Medimos tu nivel real para partir del punto correcto.' },
  { titulo: 'Práctica guiada', texto: 'Aprendes resolviendo problemas con acompañamiento cercano.' },
  { titulo: 'Dominio', texto: 'Consolidas con retos, proyectos y seguimiento continuo.' },
]

export default function SobreNosotros() {
  return (
    <Section
      id="sobre-nosotros"
      eyebrow="// Nosotros"
      title="Sobre Nosotros"
      subtitle="Quiénes somos, de dónde venimos y cómo enseñamos."
    >
      <div className="grid items-center gap-8 sm:gap-10 md:grid-cols-[1.3fr_1fr]">
        <Reveal variant="left" as="article" className="space-y-4">
          <p className="text-muted-foreground">
            NexusAcademy nació en 2010 como un círculo de estudio de olimpiadas de
            matemáticas. Hoy somos una escuela de ciencias exactas e ingeniería que
            convierte el miedo a los números en dominio y confianza, con docentes de
            posgrado y una metodología centrada en la intuición.
          </p>
          <h3 className="font-heading text-xl font-semibold text-foreground">
            Nuestros valores
          </h3>
          <ul className="space-y-2">
            {valores.map((v) => (
              <li key={v} className="flex items-start gap-3 text-muted-foreground">
                <span className="mt-1 font-mono text-primary">✓</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="right" className="surface glow overflow-hidden p-2">
          <img
            src={photo('classroom,blackboard,mathematics', 640, 480)}
            alt="Estudiantes resolviendo ejercicios frente a un pizarrón en las instalaciones de NexusAcademy"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover"
          />
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <h3 className="mb-6 text-center font-heading text-xl font-semibold text-foreground">
          Nuestra trayectoria
        </h3>
        <ol className="relative mx-auto max-w-2xl border-l border-primary/25 pl-8">
          {hitos.map((h) => (
            <li key={h.año} className="mb-6 last:mb-0">
              <span className="absolute -left-3 mt-1 size-5 rounded-full border border-primary/40 bg-primary/20" />
              <p className="formula w-fit">{h.año}</p>
              <p className="mt-1 text-sm text-muted-foreground">{h.texto}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {metodologia.map((m, i) => (
          <Reveal key={m.titulo} delay={i * 90} className="surface card-glow p-6 text-center">
            <p className="font-mono text-3xl font-bold text-primary">0{i + 1}</p>
            <h4 className="mt-2 font-heading font-semibold text-foreground">{m.titulo}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{m.texto}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
