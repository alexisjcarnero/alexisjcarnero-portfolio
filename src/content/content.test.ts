import { describe, expect, it } from 'vitest'
import { getContent } from '.'

const text = JSON.stringify(getContent())

describe('contenido', () => {
  it('no publica el teléfono ni textos pendientes o de prueba', () => {
    expect(text).not.toMatch(/3574|416654/)
    expect(text).not.toMatch(/PENDIENTE|de prueba"|de muestra/)
  })

  it('no muestra enlaces vacíos', () => {
    const { contact, career } = getContent()
    const links = [
      ...contact.links,
      ...career.jobs.flatMap((job) => job.links ?? []),
      ...career.cases.flatMap((study) => study.links ?? []),
    ]
    for (const link of links) expect(link.href).toMatch(/^(https:\/\/|mailto:)./)
  })
})
