/** Geometría del doblez, en coordenadas de la hoja: el lomo está en x = 0. */
export interface Point {
  x: number
  y: number
}

/** Dónde está ahora el punto tomado y a qué altura del borde derecho estaba (abajo si falta). */
export type Grip = Point & { from?: number }

export interface Fold {
  /** Parte de la hoja que sigue plana. */
  flat: Point[]
  /** Parte que ya se levantó y deja ver la hoja de abajo. */
  revealed: Point[]
  /** El reverso doblado: `revealed` reflejado sobre el pliegue. */
  flap: Point[]
  /** Punto medio del pliegue y dirección desde él hacia la esquina original. */
  mid: Point
  normal: Point
  distance: number
}

function limit(point: Point, center: Point, radius: number): Point {
  const distance = Math.hypot(point.x - center.x, point.y - center.y)
  if (distance <= radius) return point
  const k = radius / distance
  return { x: center.x + (point.x - center.x) * k, y: center.y + (point.y - center.y) * k }
}

/** El papel está cosido al lomo: el punto tomado no puede alejarse de él más que en reposo. */
export function clampCorner(point: Point, width: number, height: number, from = height): Point {
  const fromBottom = limit(point, { x: 0, y: height }, Math.hypot(width, height - from))
  return limit(fromBottom, { x: 0, y: 0 }, Math.hypot(width, from))
}

/** Recorrido automático de la esquina inferior. `turned`: 0 = plana, 1 = dada vuelta. */
export function cornerPath(turned: number, width: number, height: number): Point {
  const lift = Math.sin(Math.PI * turned) * Math.min(width, height) * 0.35
  return clampCorner({ x: width * (1 - 2 * turned), y: height - lift }, width, height)
}

/** Recorta un polígono y conserva lo que cumple `side(p) >= 0`. */
function clip(polygon: Point[], side: (point: Point) => number): Point[] {
  const result: Point[] = []
  polygon.forEach((a, index) => {
    const b = polygon[(index + 1) % polygon.length]
    const da = side(a)
    const db = side(b)
    if (da >= 0) result.push(a)
    if ((da > 0 && db < 0) || (da < 0 && db > 0)) {
      const t = da / (da - db)
      result.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
    }
  })
  return result
}

/** Doblez que se forma al llevar hasta `corner` el punto del borde derecho a la altura `from`. */
export function computeFold(corner: Point, width: number, height: number, from = height): Fold {
  const page = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ]
  const origin = { x: width, y: from }
  const distance = Math.hypot(origin.x - corner.x, origin.y - corner.y)
  if (distance < 1) {
    return { flat: page, revealed: [], flap: [], mid: origin, normal: { x: 1, y: 0 }, distance: 0 }
  }

  const normal = { x: (origin.x - corner.x) / distance, y: (origin.y - corner.y) / distance }
  const mid = { x: (origin.x + corner.x) / 2, y: (origin.y + corner.y) / 2 }
  const side = (p: Point) => (p.x - mid.x) * normal.x + (p.y - mid.y) * normal.y

  const flat = clip(page, (p) => -side(p))
  const revealed = clip(page, side)
  const flap = revealed.map((p) => {
    const d = 2 * side(p)
    return { x: p.x - d * normal.x, y: p.y - d * normal.y }
  })
  return { flat, revealed, flap, mid, normal, distance }
}
