import { CONTACT } from '../content'
import { Logo } from './ui'

const COLUMNS = [
  { title: 'Services', href: '#services', links: ['Air Freight', 'Sea Freight', 'Road Transport', 'Warehousing'] },
  { title: 'Industries', href: '#industries', links: ['Manufacturers', 'Retailers', 'Wholesalers'] },
]

const COMPANY = [
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why' },
  { label: 'How It Works', href: '#how' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  const columns = [
    ...COLUMNS.map(({ title, href, links }) => ({ title, links: links.map((label) => ({ label, href })) })),
    { title: 'Company', links: COMPANY },
  ]
  return (
    <footer className="bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-3">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
              Seamless international freight forwarding solutions that keep your business moving across borders.
            </p>
          </div>
          {columns.map(({ title, links }) => (
            <div key={title} className="lg:col-span-2">
              <h2 className="font-heading font-bold text-teal-light">{title}</h2>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 lg:col-span-3">
            <h2 className="font-heading font-bold text-teal-light">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/70">
              <li className="break-words">{CONTACT.email}</li>
              <li>{CONTACT.phone}</li>
              <li>{CONTACT.office}</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row">
          <p>© 2026 Naksha Navigators. All rights reserved.</p>
          <p>Global Freight Forwarding · Built for businesses that move the world.</p>
        </div>
      </div>
    </footer>
  )
}
