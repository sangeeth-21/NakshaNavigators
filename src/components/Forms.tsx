import { useState } from 'react'
import type { ReactNode, SubmitEvent } from 'react'
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { CONTACT, SHIPMENT_TYPES } from '../content'
import { submitForm } from '../submit'
import { Reveal } from './ui'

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
    <section id="quote" className="section relative overflow-hidden bg-navy text-white">
      <img src="/images/quote.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-navy/70 lg:bg-transparent lg:bg-linear-to-r lg:from-navy/90 lg:via-navy/60 lg:to-navy/25" />
      <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 className="font-heading text-[2.25rem] leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
            Get your freight quote.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
            Tell us what you're shipping and where it needs to go. Our logistics experts will respond with a customized solution
            tailored to your business.
          </p>
        </div>
        <Reveal className="lg:col-span-7">
          <form onSubmit={onSubmit} className="glass-navy rounded-md p-5 sm:p-8 lg:p-10">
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
            <button disabled={busy} className="btn mt-7 w-full bg-teal text-navy hover:bg-teal-light">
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
    <section id="contact" className="section">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 className="font-heading text-[2.25rem] leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
            Let's talk logistics.
          </h2>
          <dl className="mt-10 max-w-sm">
            {DETAILS.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4 border-t border-rule py-5">
                <Icon className="mt-0.5 size-6 shrink-0 text-teal-ink" strokeWidth={1.4} />
                <div className="min-w-0">
                  <dt className="text-sm text-slate">{label}</dt>
                  <dd className="mt-0.5 font-medium">
                    {href ? (
                      <a href={href} className="underline-offset-4 hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <a
            href={`https://wa.me/${CONTACT.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-4 border border-navy hover:bg-navy hover:text-white"
          >
            <MessageCircle className="size-5" /> Chat on WhatsApp
          </a>
        </div>
        <Reveal className="lg:col-span-7">
          <form onSubmit={onSubmit}>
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
            <button disabled={busy} className="btn mt-7 w-full bg-navy text-white hover:bg-navy-700 sm:w-auto">
              {busy ? 'Sending…' : 'Send Message'}
            </button>
            {message}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
