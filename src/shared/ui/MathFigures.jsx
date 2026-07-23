// Ilustraciones matemáticas en SVG. Usan `currentColor` para el trazo, así que
// heredan el color del texto del contenedor (p. ej. `text-primary`).

function Axes({ w, h }) {
  return (
    <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5">
      <line x1="10" y1={h - 20} x2={w - 8} y2={h - 20} />
      <line x1="24" y1="8" x2="24" y2={h - 8} />
    </g>
  )
}

export function ParabolaPlot({ className }) {
  return (
    <svg viewBox="0 0 220 180" className={className} role="img" aria-label="Gráfica de una parábola">
      <Axes w={220} h={180} />
      <path
        d="M40 30 Q110 210 180 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        [40, 30],
        [180, 30],
        [110, 120],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="currentColor" />
      ))}
    </svg>
  )
}

export function SineWave({ className }) {
  return (
    <svg viewBox="0 0 220 120" className={className} role="img" aria-label="Onda senoidal">
      <Axes w={220} h={120} />
      <path
        d="M24 60 Q49 12 74 60 T124 60 T174 60 T224 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function UnitCircle({ className }) {
  return (
    <svg viewBox="0 0 180 160" className={className} role="img" aria-label="Círculo trigonométrico">
      <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5">
        <line x1="20" y1="80" x2="160" y2="80" />
        <line x1="90" y1="10" x2="90" y2="150" />
      </g>
      <circle cx="90" cy="80" r="60" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <line x1="90" y1="80" x2="132" y2="38" stroke="currentColor" strokeWidth="3" />
      <path d="M120 80 A30 30 0 0 0 111 59" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="132" cy="38" r="4.5" fill="currentColor" />
    </svg>
  )
}

export function BarChart({ className }) {
  const barras = [40, 70, 55, 95, 75]
  return (
    <svg viewBox="0 0 220 140" className={className} role="img" aria-label="Gráfica de barras estadística">
      <line x1="24" y1="120" x2="210" y2="120" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      {barras.map((alto, i) => (
        <rect
          key={i}
          x={36 + i * 36}
          y={120 - alto}
          width="24"
          height={alto}
          rx="3"
          fill="currentColor"
          fillOpacity={0.55 + i * 0.09}
        />
      ))}
    </svg>
  )
}

export function Truss({ className }) {
  return (
    <svg viewBox="0 0 220 130" className={className} role="img" aria-label="Estructura de armadura de ingeniería">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M20 110 H200" />
        <path d="M20 110 L60 50 L100 110 L140 50 L180 110 L200 110" />
        <path d="M60 50 L140 50" />
        <path d="M60 50 L100 110 M140 50 L100 110" />
      </g>
      {[
        [20, 110],
        [60, 50],
        [100, 110],
        [140, 50],
        [180, 110],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="currentColor" />
      ))}
    </svg>
  )
}

export function RightTriangle({ className }) {
  return (
    <svg viewBox="0 0 200 150" className={className} role="img" aria-label="Triángulo rectángulo">
      <path
        d="M30 120 L170 120 L30 30 Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M30 108 H42 V120" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
