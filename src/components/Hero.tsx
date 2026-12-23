import { ArrowRight, Asterisk } from 'lucide-react'
import { SERVICES } from '../content'
import { RouteMap } from './RouteMap'

export function Hero() {
  return (
    <section id="top" className="ambient-dark flex min-h-[min(100svh,56rem)] flex-col overflow-hidden">
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 pt-28 pb-14 md:px-8 xl:grid-cols-[minmax(0,33rem)_minmax(0,1fr)]">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-teal-light uppercase">Global Freight Forwarding</p>
          <h1 className="mt-6 font-heading text-[2.75rem] leading-none font-extrabold tracking-tight text-white sm:text-6xl xl:text-[3.5rem]">
            Global Freight Solutions, Delivered With <span className="text-teal">Precision</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            From manufacturers to retailers and wholesalers, Naksha Navigators provides seamless international freight forwarding
            solutions that keep your business moving.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#quote"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-teal px-7 font-semibold whitespace-nowrap text-navy transition-colors hover:bg-teal-light"
            >
              Request a Quote
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex h-14 items-center justify-center glass rounded-full px-7 font-medium whitespace-nowrap text-white transition-colors hover:border-teal-light"
            >
              Explore Our Services
            </a>
          </div>
        </div>
        {/* From xl up the panel runs past the container towards the right edge of the window. */}
        <div className="glass rounded-3xl p-4 sm:p-6 xl:-mr-[clamp(0rem,calc((100vw-80rem)/2),8rem)]">
          <RouteMap />
        </div>
      </div>
      <div className="overflow-hidden border-t border-white/15 bg-white/5 py-5">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex">
              {SERVICES.map((service) => (
                <li
                  key={service.title}
                  className="flex items-center font-heading text-2xl font-light whitespace-nowrap text-white/75 md:text-3xl"
                >
                  <span className="px-8">{service.title}</span>
                  <Asterisk className="size-5 text-teal" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
