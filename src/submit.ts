import { CONTACT } from './content'

const API_URL = import.meta.env.VITE_API_URL as string | undefined

/**
 * Posts the form to `${VITE_API_URL}${path}` as JSON. With no API configured,
 * opens the visitor's email app with the details filled in instead.
 */
export async function submitForm(path: string, subject: string, fields: Record<string, string>): Promise<'sent' | 'email'> {
  if (!API_URL) {
    const body = Object.entries(fields)
      .filter(([, value]) => value)
      .map(([key, value]) => `${key.replaceAll('_', ' ')}: ${value}`)
      .join('\n')
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    return 'email'
  }

  const response = await fetch(API_URL + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields),
  })
  if (!response.ok) throw new Error(`Request failed: ${response.status}`)
  return 'sent'
}
