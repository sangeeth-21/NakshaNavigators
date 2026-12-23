import type { CSSProperties, ReactNode } from 'react'
import { Compass } from 'lucide-react'
import { useInView } from '../motion'
import { WORLD_DOTS } from '../worldDots'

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

type HeadingProps = { eyebrow: string; title: string; intro?: string; dark?: boolean }

export function SectionHeading({ eyebrow, title, intro, dark = false }: HeadingProps) {
  return (
    <Reveal className="max-w-2xl">
      <p className={`mb-4 text-xs font-semibold tracking-[0.28em] uppercase ${dark ? 'text-teal' : 'text-teal-ink'}`}>
        {eyebrow}
      </p>
      <h2
        className={`font-heading text-4xl leading-[1.05] font-extrabold tracking-tight md:text-5xl ${dark ? 'text-white' : 'text-navy'}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? 'text-white/70' : 'text-slate'}`}>{intro}</p>}
    </Reveal>
  )
}

/** The hero's world map, reused as a backdrop for frosted panels. */
export function DotField({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 20 1000 400" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <path d={WORLD_DOTS} stroke="#0096b4" strokeOpacity="0.5" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

/** Full-bleed photo with a navy wash, darkest on the side that carries the heading. */
export function PhotoBackdrop({ src }: { src: string }) {
  return (
    <>
      <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-navy/80 lg:bg-transparent lg:bg-linear-to-r lg:from-navy/95 lg:via-navy/80 lg:to-navy/45" />
    </>
  )
}

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg border border-white/15 bg-white/10">
        <Compass className="size-5 text-teal-light transition-transform duration-500 group-hover:rotate-45" />
      </span>
      <span className="flex flex-col gap-0.5 leading-none">
        <span className="font-heading text-[15px] font-extrabold tracking-tight text-white">Naksha Navigators</span>
        <span className="text-[10px] tracking-[0.28em] uppercase text-teal-light">Beyond Borders</span>
      </span>
    </a>
  )
}
