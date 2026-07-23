import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'

const derechosArco = [
  { titulo: 'Acceso', texto: 'Conocer qué datos personales tenemos sobre ti y para qué los usamos.' },
  { titulo: 'Rectificación', texto: 'Solicitar la corrección de tu información cuando sea inexacta o incompleta.' },
  { titulo: 'Cancelación', texto: 'Pedir que eliminemos tus datos de nuestros registros cuando proceda.' },
  { titulo: 'Oposición', texto: 'Oponerte al uso de tus datos para fines específicos.' },
]

const terminos = [
  'El contenido del sitio es informativo y puede actualizarse sin previo aviso.',
  'Las marcas, textos y materiales didácticos son propiedad de NexusAcademy.',
  'Los precios y programas están sujetos a disponibilidad y a cambios por ciclo.',
  'El uso del formulario de contacto implica la aceptación de este aviso.',
]

export default function AvisoPrivacidad() {
  return (
    <Section
      id="aviso-privacidad"
      eyebrow="// Legal"
      title="Aviso de Privacidad y Términos Legales"
      subtitle="Cómo tratamos tus datos y las condiciones de uso del sitio."
    >
      <Reveal
        as="article"
        className="surface mx-auto max-w-3xl space-y-6 p-8 text-sm text-muted-foreground"
      >
        <p>
          <strong className="text-foreground">NexusAcademy</strong>, con domicilio
          en Av. del Conocimiento 314, Ciudad de México, es responsable del
          tratamiento de tus datos personales conforme a la Ley Federal de
          Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
        </p>

        <div>
          <h3 className="mb-2 font-heading text-base font-semibold text-foreground">
            ¿Para qué usamos tus datos?
          </h3>
          <ul className="list-disc space-y-1 pl-6">
            <li>Responder solicitudes de información y contacto.</li>
            <li>Gestionar inscripciones, pagos y seguimiento académico.</li>
            <li>Enviarte avisos sobre programas, becas y eventos (solo si lo autorizas).</li>
          </ul>
          <p className="mt-2">
            No compartimos tu información con terceros con fines comerciales sin tu
            consentimiento.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-heading text-base font-semibold text-foreground">
            Tus derechos ARCO
          </h3>
          <ol className="list-decimal space-y-2 pl-6">
            {derechosArco.map((d) => (
              <li key={d.titulo}>
                <strong className="text-foreground">{d.titulo}:</strong> {d.texto}
              </li>
            ))}
          </ol>
          <p className="mt-2">
            Para ejercerlos, escribe a{' '}
            <a
              href="mailto:privacidad@nexusacademy.mx"
              className="text-primary hover:underline"
            >
              privacidad@nexusacademy.mx
            </a>
            .
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-heading text-base font-semibold text-foreground">
            Términos y condiciones
          </h3>
          <ul className="list-disc space-y-1 pl-6">
            {terminos.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <p className="text-xs">Última actualización: julio de 2026.</p>
      </Reveal>
    </Section>
  )
}
