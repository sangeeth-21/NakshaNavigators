import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { ASSURANCES, INDUSTRIES, PILLARS, REASONS, SERVICES, STATS, STEPS } from '../content'
import { prefersReducedMotion, useInView } from '../motion'
import { RouteMap } from './RouteMap'
import { Reveal, SectionHeading } from './ui'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHeading
          label="Who We Are"
          title="We simplify global trade, end to end."
          intro="At Naksha Navigators, we simplify global trade through reliable freight forwarding, advanced logistics solutions, and personalized service. Our mission is to help businesses transport goods efficiently, safely, and cost-effectively across borders."
        />
        <Reveal className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div key={title}>
              <Icon className="size-8 text-teal-ink" strokeWidth={1.4} />
              <h3 className="mt-5 font-heading text-xl font-medium">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Services() {
  const featured = SERVICES.filter((service) => service.img)
  const supporting = SERVICES.filter((service) => !service.img)
  return (
    <section id="services" className="section bg-mist">
      <div className="container-page">
        <SectionHeading
          label="What We Move"
          title="Logistics services, engineered for scale."
          intro="Eight core capabilities that cover every mile of your supply chain — from tarmac to doorstep."
        />
        <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
          {featured.map(({ title, desc, img }, i) => (
            <Reveal key={title} delay={i * 90} className="group">
              <div className="aspect-4/3 overflow-hidden rounded-md xl:aspect-4/5">
                <img
                  src={img}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-5 font-heading text-2xl">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{desc}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-x-6 sm:grid-cols-2 xl:grid-cols-4">
          {supporting.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-5 border-t border-rule py-7 xl:block">
              <Icon className="size-7 shrink-0 text-teal-ink" strokeWidth={1.4} />
              <div>
                <h3 className="font-heading text-xl font-medium xl:mt-5">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section id="industries" className="section">
      <div className="container-page">
        <SectionHeading label="Industries We Serve" title="Built for the businesses that move the world." />
        <div className="mt-16 lg:mt-20">
          {INDUSTRIES.map(({ title, desc }) => (
            <Reveal key={title}>
              <div className="grid gap-x-8 gap-y-3 border-t border-rule py-8 lg:grid-cols-12 lg:py-10">
                <h3 className="font-heading text-3xl tracking-[-0.01em] lg:col-span-4 lg:text-4xl">{title}</h3>
                <p className="max-w-2xl text-lg leading-relaxed text-slate lg:col-span-8">{desc}</p>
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
    <section id="why" className="section bg-navy text-white">
      <div className="container-page">
        <SectionHeading dark label="Why Naksha Navigators" title="A logistics partner you can build on." />
        <div className="mt-14 lg:mt-20">
          <RouteMap />
        </div>
        <dl className="mt-14 grid gap-x-8 sm:grid-cols-3 lg:mt-20">
          {STATS.map(({ value, suffix, label }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-4 border-t border-white/25 py-5 sm:flex-col-reverse sm:justify-end"
            >
              <dt className="text-white/75">{label}</dt>
              <dd className="font-heading text-5xl font-light tabular-nums lg:text-7xl">
                <Counter value={value} />
                {suffix}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-12 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title }) => (
            <li key={title} className="flex items-start gap-3.5">
              <Icon className="size-6 shrink-0 text-teal-light" strokeWidth={1.4} />
              {title}
            </li>
          ))}
        </ul>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/25 pt-6 text-white/75">
          {ASSURANCES.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="size-4 text-teal-light" /> {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section id="how" className="section">
      <div className="container-page">
        <SectionHeading label="How It Works" title="From quote to delivery in five moves." />
        <ol className="mt-16 grid lg:mt-24 xl:grid-cols-5">
          {STEPS.map(({ title, desc }, i) => (
            <li
              key={title}
              className="relative border-l border-rule pb-10 pl-8 last:border-transparent last:pb-0 xl:border-t xl:border-l-0 xl:pt-8 xl:pr-6 xl:pb-0 xl:pl-0 xl:last:border-rule"
            >
              {/* The marker sits on the line, which runs down on small screens and across on large ones. */}
              <span className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-white bg-teal-ink xl:-top-[7px] xl:left-0" />
              <h3 className="font-heading text-xl font-medium">
                <span className="mr-2 text-teal-ink">{i + 1}.</span>
                {title}
              </h3>
              <p className="mt-2 max-w-xl leading-relaxed text-slate">{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
