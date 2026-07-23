import { cn } from '@/lib/utils'
import Reveal from './Reveal'

export default function Section({
  id,
  title,
  subtitle,
  eyebrow,
  full = false,
  className,
  children,
}) {
  const inner = (
    <>
      {title && (
        <Reveal as="header" className="mb-10 text-center sm:mb-12">
          {eyebrow && (
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs tracking-wide text-primary">
              {eyebrow}
            </span>
          )}
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{subtitle}</p>
          )}
        </Reveal>
      )}
      {children}
    </>
  )

  if (full) {
    return (
      <section id={id} className={cn('scroll-mt-20', className)}>
        {inner}
      </section>
    )
  }

  return (
    <section
      id={id}
      className={cn('mx-auto max-w-5xl scroll-mt-20 px-6 py-16 sm:py-24', className)}
    >
      {inner}
    </section>
  )
}
