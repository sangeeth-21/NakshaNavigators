import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../content'
import { Logo } from './ui'

/** The href of the nav section crossing the middle of the window, if any. */
function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          const href = `#${target.id}`
          setActive((current) => (isIntersecting ? href : current === href ? '' : current))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { href } of NAV) {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])
  return active
}

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  // While the menu covers the page: stop the page scrolling, and close on Escape or when the desktop nav takes over.
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && close()
    const desktop = window.matchMedia('(min-width: 64rem)')
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-white text-navy">
      <nav aria-label="Main">
        <div className="container-page flex h-18 items-center justify-between gap-6">
          <Logo />
          <div className="hidden items-center gap-7 lg:flex">
            {NAV.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? 'true' : undefined}
                className="border-b-2 border-transparent py-2 text-[0.9375rem] font-medium transition-colors hover:border-current aria-current:border-teal"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#quote"
            className="hidden min-h-11 items-center rounded-md bg-teal px-5 text-[0.9375rem] font-semibold whitespace-nowrap text-navy transition-colors hover:bg-teal-light lg:inline-flex"
          >
            Request a Quote
          </a>
          <button
            type="button"
            className="-mr-2.5 grid size-11 place-items-center lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <div id="mobile-menu" hidden={!open} className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-rule bg-white lg:hidden">
          <div className="container-page flex min-h-full flex-col justify-between gap-8 py-6">
            <div>
              {NAV.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-rule py-4 font-heading text-2xl"
                >
                  {label}
                </a>
              ))}
            </div>
            <a href="#quote" onClick={() => setOpen(false)} className="btn bg-teal text-navy">
              Request a Quote
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
