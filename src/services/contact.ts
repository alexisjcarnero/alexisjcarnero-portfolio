import { z } from 'zod'

// La política de seguridad del sitio prohíbe eval, que Zod usa para validar más rápido.
z.config({ jitless: true })

const required = z.string().trim().min(1, 'required')

export const contactSchema = z.object({
  name: required.max(100, 'tooLong'),
  email: required.max(200, 'tooLong').pipe(z.email('email')),
  subject: z.string().trim().max(150, 'tooLong'),
  message: required.max(3000, 'tooLong'),
  /** Campo trampa: solo lo completan los robots. */
  _gotcha: z.string(),
})

export type ContactData = z.infer<typeof contactSchema>
export type FieldError = 'required' | 'email' | 'tooLong'
export type SubmitResult = 'sent' | 'limit' | 'error' | 'unavailable'

// Se lee en cada llamada para poder cambiarlo en las pruebas.
const endpoint = () => import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

export const contactAvailable = () => Boolean(endpoint())

/** Único punto que conoce Formspree: para usar un backend propio se cambia solo esto. */
export async function submitContact(data: ContactData): Promise<SubmitResult> {
  const url = endpoint()
  if (!url) return 'unavailable'
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15_000),
    })
    if (response.ok) return 'sent'
    return response.status === 429 ? 'limit' : 'error'
  } catch {
    return 'error'
  }
}
