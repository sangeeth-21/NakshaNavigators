import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-navy text-white">
      <img
        src="/images/hero-2400.webp"
        srcSet="/images/hero-1200.webp 1200w, /images/hero-2400.webp 2400w"
        sizes="max(100vw, 150svh)"
        alt="Container ship being loaded by cranes at a deep-water port"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[72%_50%]"
      />
      {/* Darkens the photo only where the header and the text sit. */}
      <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/65 to-navy/45 lg:via-navy/50" />
      <div className="container-page relative pt-32 pb-12 sm:pb-16 lg:pb-20">
        <h1 className="max-w-4xl font-heading text-[2.75rem] leading-[1.04] tracking-[-0.025em] sm:text-6xl lg:text-[5rem]">
          Global Freight Solutions, Delivered With Precision
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-xl text-lg leading-relaxed text-white/90">
            From manufacturers to retailers and wholesalers, Naksha Navigators provides seamless international freight forwarding
            solutions that keep your business moving.
          </p>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href="#quote" className="btn bg-teal text-navy hover:bg-teal-light">
              Request a Quote <ArrowRight className="size-5" />
            </a>
            <a href="#services" className="btn glass-navy text-white hover:border-white">
              Explore Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
