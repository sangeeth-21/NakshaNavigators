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

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="fixed inset-x-3 top-3 z-50 md:inset-x-6">
      <nav aria-label="Main" className="glass-navy mx-auto [--glass-tint:0.84] max-w-7xl rounded-2xl px-4 md:px-5">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            {NAV.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? 'true' : undefined}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white aria-current:bg-white/15 aria-current:text-white"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#quote"
              className="hidden rounded-full bg-teal px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-navy transition-colors hover:bg-teal-light sm:block"
            >
              Request a Quote
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full text-white lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div
          id="mobile-menu"
          hidden={!open}
          className="max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-white/15 py-3 lg:hidden"
        >
          {[...NAV, { label: 'Request a Quote', href: '#quote' }].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-2 py-3 font-medium text-white hover:bg-white/10"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
