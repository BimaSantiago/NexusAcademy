import { useState } from 'react'
import Section from '../../shared/ui/Section'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'

const CORREO_DESTINO = 'nivc080625hmctgra3@soycecytem.mx'
const ENDPOINT = `https://formsubmit.co/ajax/${CORREO_DESTINO}`

const estadoInicial = { nombre: '', correo: '', telefono: '', asunto: '', mensaje: '' }

export default function Contacto() {
  const [datos, setDatos] = useState(estadoInicial)
  const [estado, setEstado] = useState('idle') // idle | enviando | ok | error

  const handleChange = (e) => {
    setDatos((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setEstado('enviando')

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Nombre: datos.nombre,
          Correo: datos.correo,
          Teléfono: datos.telefono || 'No proporcionado',
          Asunto: datos.asunto,
          Mensaje: datos.mensaje,
          _subject: `Contacto NexusAcademy: ${datos.asunto || 'Sin asunto'}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = await res.json()
      if (data.success === 'true' || data.success === true) {
        setEstado('ok')
        setDatos(estadoInicial)
      } else {
        setEstado('error')
      }
    } catch {
      setEstado('error')
    }
  }

  const enviando = estado === 'enviando'

  return (
    <Section
      id="contacto"
      eyebrow="// Contacto"
      title="Formulario de Contacto"
      subtitle="¿Tienes dudas? Escríbenos y te responderemos pronto."
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <form
        onSubmit={handleSubmit}
        className="surface card-glow p-8"
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="nombre">Nombre</FieldLabel>
            <Input
              id="nombre"
              name="nombre"
              type="text"
              required
              value={datos.nombre}
              onChange={handleChange}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="correo">Correo electrónico</FieldLabel>
            <Input
              id="correo"
              name="correo"
              type="email"
              required
              value={datos.correo}
              onChange={handleChange}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="telefono">Teléfono</FieldLabel>
            <Input
              id="telefono"
              name="telefono"
              type="tel"
              value={datos.telefono}
              onChange={handleChange}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="asunto">Asunto</FieldLabel>
            <select
              id="asunto"
              name="asunto"
              required
              value={datos.asunto}
              onChange={handleChange}
              className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="">Selecciona una opción</option>
              <option value="Información de programas">Información de programas</option>
              <option value="Becas y financiamiento">Becas y financiamiento</option>
              <option value="Alianzas empresariales">Alianzas empresariales</option>
            </select>
          </Field>

          <Field>
            <FieldLabel htmlFor="mensaje">Mensaje</FieldLabel>
            <Textarea
              id="mensaje"
              name="mensaje"
              rows="4"
              required
              value={datos.mensaje}
              onChange={handleChange}
            />
          </Field>

          <Button type="submit" size="lg" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Enviar mensaje'}
          </Button>

          {estado === 'ok' && (
            <p role="status" className="font-medium text-primary">
              ¡Gracias! Tu mensaje se envió correctamente.
            </p>
          )}
          {estado === 'error' && (
            <p role="alert" className="font-medium text-destructive">
              Ocurrió un error al enviar. Inténtalo de nuevo más tarde.
            </p>
          )}
        </FieldGroup>
      </form>

      <aside className="surface space-y-6 p-8">
        <h3 className="font-heading text-xl font-semibold text-foreground">
          Datos de contacto
        </h3>
        <ul className="space-y-4 text-sm">
          <li className="flex flex-col">
            <span className="font-mono text-xs uppercase tracking-wide text-primary">
              Dirección
            </span>
            <span className="text-muted-foreground">
              Av. del Conocimiento 314, Col. Politécnica, Ciudad de México, CP 07340
            </span>
          </li>
          <li className="flex flex-col">
            <span className="font-mono text-xs uppercase tracking-wide text-primary">
              Teléfono
            </span>
            <a href="tel:+525555123456" className="text-muted-foreground hover:text-primary">
              +52 55 5512 3456
            </a>
          </li>
          <li className="flex flex-col">
            <span className="font-mono text-xs uppercase tracking-wide text-primary">
              Correo
            </span>
            <a
              href="mailto:hola@nexusacademy.mx"
              className="text-muted-foreground hover:text-primary"
            >
              hola@nexusacademy.mx
            </a>
          </li>
          <li className="flex flex-col">
            <span className="font-mono text-xs uppercase tracking-wide text-primary">
              Horario
            </span>
            <span className="text-muted-foreground">
              Lunes a viernes 9:00–20:00 · Sábados 9:00–14:00
            </span>
          </li>
        </ul>
        <Button
          asChild
          variant="outline"
          className="w-full border-primary/30 hover:border-primary/60 hover:text-primary"
        >
          <a
            href="https://wa.me/525555123456"
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbenos por WhatsApp
          </a>
        </Button>
      </aside>
      </div>

      <div className="mt-12 text-center">
        <h3 className="mb-4 font-heading text-xl font-semibold text-foreground">
          Encuéntranos
        </h3>
        <div className="surface glow mx-auto w-full max-w-3xl overflow-hidden p-2">
          <iframe
            title="Ubicación de NexusAcademy en Google Maps"
            src="https://www.google.com/maps?q=Ciudad+de+Mexico&output=embed"
            loading="lazy"
            className="aspect-video w-full rounded-xl border-0"
          ></iframe>
        </div>
      </div>
    </Section>
  )
}
