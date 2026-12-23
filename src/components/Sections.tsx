import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { ASSURANCES, INDUSTRIES, PILLARS, REASONS, SERVICES, STATS, STEPS } from '../content'
import { prefersReducedMotion, useInView } from '../motion'
import { DotField, PhotoBackdrop, Reveal, SectionHeading } from './ui'

const container = 'relative mx-auto max-w-7xl px-5 md:px-8'
const section = 'relative overflow-hidden py-24 md:py-32'

export function About() {
  return (
    <section id="about" className={`ambient-light ${section}`}>
      <div className={`${container} grid items-start gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Chapter 01 — Who We Are"
            title="We simplify global trade, end to end."
            intro="At Naksha Navigators, we simplify global trade through reliable freight forwarding, advanced logistics solutions, and personalized service. Our mission is to help businesses transport goods efficiently, safely, and cost-effectively across borders."
          />
        </div>
        <div className="relative grid gap-5 sm:grid-cols-2 lg:col-span-7">
          <DotField className="top-1/2 left-0 w-[130%] max-w-none -translate-y-1/2" />
          {PILLARS.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 80} className="glass-light hover-lift rounded-2xl p-6 md:p-8">
              <span className="mb-6 grid size-12 place-items-center rounded-xl bg-navy text-teal-light">
                <Icon className="size-6" />
              </span>
              <h3 className="font-heading text-xl font-bold text-navy">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="services" className={`ambient-dark ${section}`}>
      <div className={container}>
        <SectionHeading
          dark
          eyebrow="Chapter 02 — What We Move"
          title="Logistics services, engineered for scale."
          intro="Eight core capabilities that cover every mile of your supply chain — from tarmac to doorstep."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, desc, img }, i) => (
            <Reveal
              key={title}
              delay={(i % 3) * 80}
              className={`group glass hover-lift relative flex flex-col justify-between gap-10 overflow-hidden rounded-2xl text-white ${img ? 'min-h-80 p-3' : 'p-7'} ${i === 0 ? 'lg:col-span-2' : ''}`}
            >
              {img && (
                <img
                  src={img}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <span
                className={`relative grid size-12 place-items-center rounded-xl text-teal-light ${img ? 'glass-navy' : 'bg-white/10'}`}
              >
                <Icon className="size-6" />
              </span>
              <div className={img ? `glass-navy relative rounded-xl p-5 ${i === 0 ? 'lg:max-w-xs' : ''}` : ''}>
                <h3 className="font-heading text-xl font-bold md:text-2xl">{title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-white/85">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section id="industries" className={`ambient-light ${section}`}>
      <div className={container}>
        <SectionHeading eyebrow="Chapter 03 — Industries We Serve" title="Built for the businesses that move the world." />
        <div className="mt-14 space-y-6">
          {INDUSTRIES.map(({ title, desc, img }, i) => (
            <Reveal
              key={title}
              className="group relative flex min-h-[26rem] items-end overflow-hidden rounded-3xl p-3 sm:p-5 md:min-h-96 md:items-center"
            >
              <img
                src={img}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="glass-navy relative w-full rounded-2xl p-6 text-white md:w-7/12 md:p-10">
                <div className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="font-heading text-4xl font-extrabold text-teal-light md:text-6xl">
                    0{i + 1}
                  </span>
                  <h3 className="font-heading text-2xl font-bold md:text-3xl">{title}</h3>
                </div>
                <p className="mt-4 leading-relaxed text-white/85 md:text-lg">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Counter({ value }: { value: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0))

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(Math.max(now - start, 0) / 1400, 1)
      setProgress(1 - (1 - t) ** 3)
      if (t < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView])

  return <span ref={ref}>{Math.round(value * progress)}</span>
}

export function Why() {
  return (
    <section id="why" className={`bg-navy ${section}`}>
      <PhotoBackdrop src="/images/sea.jpg" />
      <div className={container}>
        <SectionHeading dark eyebrow="Chapter 04 — Why Naksha Navigators" title="A logistics partner you can build on." />
        <div className="mt-14 grid items-center gap-14 lg:grid-cols-2">
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-3.5 font-medium text-white/90">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-teal-light">
                  <Icon className="size-5" />
                </span>
                {title}
              </li>
            ))}
          </ul>
          <dl className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
            {STATS.map(({ value, suffix, label }) => (
              <div key={label} className="flex flex-col-reverse glass-navy rounded-2xl p-6 md:p-8">
                <dt className="mt-3 text-sm tracking-[0.15em] text-white/80 uppercase">{label}</dt>
                <dd className="font-heading text-5xl font-extrabold text-white tabular-nums md:text-6xl">
                  <Counter value={value} />
                  <span className="text-teal">{suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-8 text-white/85">
          {ASSURANCES.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="size-4 text-teal" /> {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section id="how" className={`ambient-light ${section}`}>
      <div className={container}>
        <SectionHeading eyebrow="Chapter 05 — How It Works" title="From quote to delivery in five moves." />
        <div className="relative mt-14">
          <DotField className="top-0 left-0 w-full" />
          <ol className="grid gap-4 xl:grid-cols-5">
            {STEPS.map(({ title, desc }, i) => (
              <li key={title} className="flex">
                <Reveal delay={i * 80} className="glass-light flex w-full gap-5 rounded-2xl p-5 xl:flex-col">
                  <span
                    aria-hidden="true"
                    className="grid size-14 shrink-0 place-items-center rounded-full bg-navy font-heading text-lg font-bold text-white"
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy">{title}</h3>
                    <p className="mt-2 leading-relaxed text-slate">{desc}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
