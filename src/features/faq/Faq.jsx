import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'

const preguntas = [
  {
    q: '¿Necesito conocimientos previos para empezar?',
    a: 'No. Aplicamos un diagnóstico inicial y ajustamos el punto de partida a tu nivel real, desde lo básico hasta temas avanzados.',
  },
  {
    q: '¿Las clases son en línea o presenciales?',
    a: 'Ofrecemos ambas modalidades y también esquemas híbridos. Tú eliges según el curso y tu disponibilidad.',
  },
  {
    q: '¿Preparan para exámenes de admisión a ingeniería?',
    a: 'Sí. Contamos con talleres específicos de admisión con simulacros reales y retroalimentación personalizada.',
  },
  {
    q: '¿Puedo cambiar de plan o cancelar cuando quiera?',
    a: 'Sí. No manejamos permanencia forzosa: puedes subir, bajar o pausar tu plan al cierre de cada mes.',
  },
  {
    q: '¿Ofrecen becas o descuentos?',
    a: 'Contamos con becas por promedio y descuentos por pago semestral. Escríbenos para revisar tu caso.',
  },
  {
    q: '¿Qué pasa si repruebo mi examen escolar?',
    a: 'Reforzamos los temas específicos sin costo adicional dentro de tu curso, hasta que domines el contenido.',
  },
]

export default function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="// Dudas"
      title="Preguntas Frecuentes"
      subtitle="Resolvemos lo que más nos preguntan antes de inscribirse."
    >
      <Reveal className="surface mx-auto max-w-2xl px-6 py-2">
        <Accordion type="single" collapsible>
          {preguntas.map((p) => (
            <AccordionItem key={p.q} value={p.q}>
              <AccordionTrigger className="text-base">{p.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {p.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  )
}
