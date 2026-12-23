import type { CSSProperties, ReactNode } from 'react'
import { Compass } from 'lucide-react'
import { useInView } from '../motion'

type RevealProps = { children: ReactNode; className?: string; delay?: number }

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

type HeadingProps = { label: string; title: string; intro?: string; dark?: boolean }

/** Section opener: a thin rule with the label on the left and the heading on the right. */
export function SectionHeading({ label, title, intro, dark = false }: HeadingProps) {
  return (
    <div className={`grid gap-x-8 gap-y-6 border-t pt-6 lg:grid-cols-12 ${dark ? 'border-white/25' : 'border-navy'}`}>
      <p className={`font-semibold lg:col-span-4 ${dark ? 'text-teal-light' : 'text-teal-ink'}`}>{label}</p>
      <div className="lg:col-span-8">
        <h2 className="font-heading text-[2.25rem] leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">{title}</h2>
        {intro && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-slate'}`}>{intro}</p>}
      </div>
    </div>
  )
}

/** Inherits its colour, so it works on both light and dark backgrounds. */
export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3">
      <Compass className="size-8" strokeWidth={1.4} />
      <span className="flex flex-col gap-1 leading-none">
        <span className="font-heading text-lg font-medium tracking-tight">Naksha Navigators</span>
        <span className="text-xs opacity-80">Beyond Borders</span>
      </span>
    </a>
  )
}
