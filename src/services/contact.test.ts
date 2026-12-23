import { afterEach, describe, expect, it, vi } from 'vitest'
import { contactSchema, submitContact, type ContactData } from './contact'

const data: ContactData = {
  name: 'Ana',
  email: 'ana@ejemplo.com',
  subject: '',
  message: 'Hola',
  _gotcha: '',
}

const respond = (status: number) => {
  const fetch = vi.fn().mockResolvedValue(new Response('{}', { status }))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

const errorsOf = (input: Partial<ContactData>) =>
  contactSchema.safeParse({ ...data, ...input }).error?.issues.map((issue) => issue.message)

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('validación', () => {
  it('acepta un mensaje sin asunto', () => {
    expect(errorsOf({})).toBeUndefined()
  })

  it('rechaza campos vacíos, correos mal escritos y textos enormes', () => {
    expect(errorsOf({ name: '   ' })).toContain('required')
    expect(errorsOf({ email: 'ana@' })).toContain('email')
    expect(errorsOf({ message: 'a'.repeat(3001) })).toContain('tooLong')
  })
})

describe('envío', () => {
  it('manda JSON al destino configurado', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', 'https://formspree.io/f/prueba')
    const fetch = respond(200)

    expect(await submitContact(data)).toBe('sent')

    const [url, options] = fetch.mock.calls[0]
    expect(url).toBe('https://formspree.io/f/prueba')
    expect(options.headers.Accept).toBe('application/json')
    expect(JSON.parse(options.body)).toEqual(data)
  })

  it('distingue el exceso de envíos de otros errores', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', 'https://formspree.io/f/prueba')
    respond(429)
    expect(await submitContact(data)).toBe('limit')
    respond(500)
    expect(await submitContact(data)).toBe('error')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('sin red')))
    expect(await submitContact(data)).toBe('error')
  })

  it('sin destino no envía ni simula un éxito', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', '')
    const fetch = respond(200)
    expect(await submitContact(data)).toBe('unavailable')
    expect(fetch).not.toHaveBeenCalled()
  })
})
