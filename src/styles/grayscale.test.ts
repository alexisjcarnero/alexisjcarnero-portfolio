import { describe, expect, it } from 'vitest'

const sources = import.meta.glob<string>(
  ['/src/**/*.{css,ts,tsx,svg}', '/public/*.svg', '!/src/**/*.test.*'],
  { query: '?raw', import: 'default', eager: true },
)

/** Devuelve los colores que no son grises neutros. */
function coloured(text: string): string[] {
  const hex = [...text.matchAll(/(?:#|%23)([0-9a-f]{6}|[0-9a-f]{3})\b/gi)].filter(([, value]) => {
    const size = value.length / 3
    const [r, g, b] = [0, 1, 2].map((i) => value.slice(i * size, (i + 1) * size).toLowerCase())
    return r !== g || g !== b
  })
  const rgb = [...text.matchAll(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/g)].filter(
    ([, r, g, b]) => r !== g || g !== b,
  )
  return [...hex, ...rgb].map(([match]) => match)
}

describe('escala de grises', () => {
  it('ningún archivo usa colores', () => {
    // Si alguna hoja de estilos llegara vacía, la comprobación no serviría.
    expect(sources['/src/styles/tokens.css']).toContain('--paper')
    const found = Object.entries(sources).flatMap(([path, text]) =>
      coloured(text).map((color) => `${path}: ${color}`),
    )
    expect(found).toEqual([])
  })
})
