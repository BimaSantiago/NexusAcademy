import Section from '../../shared/ui/Section'
import Reveal from '../../shared/ui/Reveal'
import { photo } from '../../shared/lib/photos'

const aliados = [
  { nombre: 'Facultad de Ingeniería', seed: 'logo-fi' },
  { nombre: 'Olimpiada Mexicana de Matemáticas', seed: 'logo-omm' },
  { nombre: 'Colegio de Actuarios', seed: 'logo-actuarios' },
  { nombre: 'InnovaLab', seed: 'logo-innovalab' },
  { nombre: 'CONACYT', seed: 'logo-conacyt' },
  { nombre: 'TechBridge', seed: 'logo-techbridge' },
]

export default function Clientes() {
  return (
    <Section
      id="clientes"
      eyebrow="// Aliados"
      title="Clientes y Aliados Estratégicos"
      subtitle="Instituciones y empresas que confían en nuestro talento y contratan egresados."
    >
      <Reveal
        as="ul"
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {aliados.map((a) => (
          <li
            key={a.nombre}
            className="surface card-glow group flex flex-col items-center gap-3 p-5"
          >
            <img
              src={photo(a.seed, 120, 120, { grayscale: true })}
              alt={`Logotipo de ${a.nombre}`}
              loading="lazy"
              className="size-16 rounded-full object-cover opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            />
            <span className="text-center text-xs text-muted-foreground group-hover:text-foreground">
              {a.nombre}
            </span>
          </li>
        ))}
      </Reveal>

      <Reveal className="mt-8 text-center text-sm text-muted-foreground">
        <p>
          Mantenemos convenios de vinculación y prácticas profesionales que
          conectan a nuestros egresados con universidades y empresas del sector
          tecnológico.
        </p>
      </Reveal>
    </Section>
  )
}
