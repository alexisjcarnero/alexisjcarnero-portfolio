import { describe, expect, it } from 'vitest'
import { clampCorner, computeFold, cornerPath } from './fold'

describe('doblez de la hoja', () => {
  it('plana: toda la hoja queda visible', () => {
    const fold = computeFold({ x: 400, y: 800 }, 400, 800)
    expect(fold.flat).toHaveLength(4)
    expect(fold.flap).toHaveLength(0)
  })

  it('al levantar la esquina, el reverso es el reflejo de lo que se destapa', () => {
    const fold = computeFold({ x: 300, y: 700 }, 400, 800)
    expect(fold.revealed).toHaveLength(3)
    // La esquina original se refleja exactamente donde se la llevó.
    expect(fold.flap.some((p) => Math.abs(p.x - 300) < 0.001 && Math.abs(p.y - 700) < 0.001)).toBe(
      true,
    )
  })

  it('dada vuelta: no queda nada plano y el reverso cae al otro lado del lomo', () => {
    const fold = computeFold(cornerPath(1, 400, 800), 400, 800)
    expect(fold.flat.every((p) => Math.abs(p.x) < 0.001)).toBe(true)
    expect(Math.min(...fold.flap.map((p) => p.x))).toBeCloseTo(-400)
  })

  it('desde el medio del costado, el pliegue es vertical', () => {
    const fold = computeFold({ x: 200, y: 400 }, 400, 800, 400)
    expect(fold.flat.map((p) => p.x).sort((a, b) => a - b)).toEqual([0, 0, 300, 300])
    expect(clampCorner({ x: 400, y: 400 }, 400, 800, 400)).toEqual({ x: 400, y: 400 })
  })

  it('no deja que el papel se separe del lomo', () => {
    const corner = clampCorner({ x: 900, y: 100 }, 400, 800)
    expect(Math.hypot(corner.x, corner.y - 800)).toBeLessThanOrEqual(400.001)
  })
})
