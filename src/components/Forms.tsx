import { useState } from 'react'
import type { ReactNode, SubmitEvent } from 'react'
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { CONTACT, SHIPMENT_TYPES } from '../content'
import { submitForm } from '../submit'
import { DotField, PhotoBackdrop, Reveal, SectionHeading } from './ui'

function useForm(path: string, subject: string, sentMessage: string, dark = false) {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]))
    setBusy(true)
    setStatus(null)
    try {
      const result = await submitForm(path, subject, fields)
      if (result === 'sent') {
        form.reset()
        setStatus({ ok: true, text: sentMessage })
      } else {
        setStatus({
          ok: true,
          text: `Your email app should open with the details filled in. If it doesn't, write to ${CONTACT.email}.`,
        })
      }
    } catch {
      setStatus({ ok: false, text: `We couldn't send this. Try again, or write to ${CONTACT.email}.` })
    } finally {
      setBusy(false)
    }
  }

  const okColor = dark ? 'text-teal-light' : 'text-teal-ink'
  const errorColor = dark ? 'text-red-300' : 'text-red-700'
  const message = (
    <p role="status" className={`font-medium ${status ? 'mt-4' : ''} ${status?.ok ? okColor : errorColor}`}>
      {status?.text}
    </p>
  )
  return { busy, onSubmit, message }
}

function Field({ id, label, wide, children }: { id: string; label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`space-y-2 ${wide ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  )
}

export function Quote() {
  const { busy, onSubmit, message } = useForm(
    '/quotes',
    'Freight quote request',
    'Quote request sent! Our logistics experts will be in touch shortly.',
    true,
  )
  return (
    <section id="quote" className="relative overflow-hidden bg-navy py-24 md:py-32">
      <PhotoBackdrop src="/images/air.jpg" />
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            dark
            eyebrow="Request a Quote"
            title="Get your freight quote."
            intro="Tell us what you're shipping and where it needs to go. Our logistics experts will respond with a customized solution tailored to your business."
          />
        </div>
        <Reveal className="lg:col-span-7">
          <form onSubmit={onSubmit} className="glass-navy rounded-3xl p-5 text-white sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="q-name" label="Name *">
                <input id="q-name" name="name" required autoComplete="name" placeholder="Jane Doe" className="field-dark" />
              </Field>
              <Field id="q-company" label="Company Name *">
                <input
                  id="q-company"
                  name="company"
                  required
                  autoComplete="organization"
                  placeholder="Acme Trading Co."
                  className="field-dark"
                />
              </Field>
              <Field id="q-email" label="Email *">
                <input
                  id="q-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@acme.com"
                  className="field-dark"
                />
              </Field>
              <Field id="q-phone" label="Phone Number *">
                <input
                  id="q-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+1 555 000 1234"
                  className="field-dark"
                />
              </Field>
              <Field id="q-type" label="Shipment Type *" wide>
                <select id="q-type" name="shipment_type" required defaultValue="" className="field-dark">
                  <option value="" disabled>
                    Select shipment type
                  </option>
                  {SHIPMENT_TYPES.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </Field>
              <Field id="q-origin" label="Origin Location *">
                <input id="q-origin" name="origin" required placeholder="Shanghai, CN" className="field-dark" />
              </Field>
              <Field id="q-dest" label="Destination Location *">
                <input id="q-dest" name="destination" required placeholder="Rotterdam, NL" className="field-dark" />
              </Field>
              <Field id="q-cargo" label="Cargo Details *" wide>
                <textarea
                  id="q-cargo"
                  name="cargo_details"
                  required
                  rows={2}
                  placeholder="e.g. 12 pallets, 8,400 kg, electronics"
                  className="field-dark"
                />
              </Field>
              <Field id="q-message" label="Message" wide>
                <textarea
                  id="q-message"
                  name="message"
                  rows={3}
                  placeholder="Anything else we should know?"
                  className="field-dark"
                />
              </Field>
            </div>
            <button
              disabled={busy}
              className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-teal font-semibold text-navy transition-colors hover:bg-teal-light disabled:opacity-60"
            >
              {busy ? 'Sending…' : 'Get Your Freight Quote'} <ArrowRight className="size-5" />
            </button>
            {message}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

const DETAILS = [
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/[^+\d]/g, '')}` },
  { icon: MapPin, label: 'Office', value: CONTACT.office },
]

export function Contact() {
  const { busy, onSubmit, message } = useForm('/contacts', 'Website enquiry', "Message sent! We'll get back to you soon.")
  return (
    <section id="contact" className="ambient-light relative overflow-hidden py-24 md:py-32">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Get In Touch" title="Let's talk logistics." />
          <ul className="mt-10 space-y-5">
            {DETAILS.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-navy text-teal-light">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm text-slate">{label}</p>
                  <p className="font-medium text-navy">
                    {href ? (
                      <a href={href} className="hover:text-teal-ink">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href={`https://wa.me/${CONTACT.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-6 py-3 font-semibold text-navy transition-colors hover:bg-[#4be083]"
          >
            <MessageCircle className="size-5" /> Chat on WhatsApp
          </a>
        </div>
        <Reveal className="relative lg:col-span-7">
          <DotField className="top-1/2 left-0 w-[125%] max-w-none -translate-y-1/2" />
          <form onSubmit={onSubmit} className="glass-light relative rounded-3xl p-5 text-navy sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="c-name" label="Name *">
                <input id="c-name" name="name" required autoComplete="name" placeholder="Your name" className="field" />
              </Field>
              <Field id="c-email" label="Email *">
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="field"
                />
              </Field>
              <Field id="c-phone" label="Phone" wide>
                <input id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 1234" className="field" />
              </Field>
              <Field id="c-message" label="Message *" wide>
                <textarea id="c-message" name="message" required rows={5} placeholder="How can we help?" className="field" />
              </Field>
            </div>
            <button
              disabled={busy}
              className="mt-6 rounded-full bg-navy px-8 py-3.5 font-semibold text-white transition-colors hover:bg-navy-700 disabled:opacity-60"
            >
              {busy ? 'Sending…' : 'Send Message'}
            </button>
            {message}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
