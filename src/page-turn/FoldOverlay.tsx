import type { MotionValue } from 'motion/react'
import { useId, useLayoutEffect, useRef, type RefObject } from 'react'
import { computeFold, type Grip, type Point } from './fold'

const toPoints = (polygon: Point[]) => polygon.map((p) => `${p.x},${p.y}`).join(' ')

interface FoldOverlayProps {
  stage: RefObject<HTMLDivElement | null>
  corner: MotionValue<Grip>
  /** La hoja que se dobla, dentro de `stage`. */
  sheetSelector?: string
}

/**
 * Recorta la hoja que se está pasando y dibuja su reverso y las sombras.
 * Todo es 2D: el texto no se deforma ni pierde nitidez.
 */
export function FoldOverlay({ stage, corner, sheetSelector = '.sheet--top' }: FoldOverlayProps) {
  const svg = useRef<SVGSVGElement>(null)
  const id = useId()

  useLayoutEffect(() => {
    const overlay = svg.current
    const sheet = stage.current?.querySelector<HTMLElement>(sheetSelector)
    if (!overlay || !sheet) return
    const part = <T extends Element>(name: string) => overlay.querySelector<T>(`[data-part="${name}"]`)!

    const headline = sheet.querySelector('.headline')
    const headlineEnd = headline
      ? headline.getBoundingClientRect().right - sheet.getBoundingClientRect().left
      : 0

    const paint = (point: Grip) => {
      const width = sheet.offsetWidth
      const height = sheet.offsetHeight
      const { flat, revealed, flap, mid, normal, distance } = computeFold(point, width, height, point.from)

      sheet.style.clipPath = `polygon(${
        flat.length > 2 ? flat.map((p) => `${p.x}px ${p.y}px`).join(',') : '0 0,0 0,0 0'
      })`

      // La tinta se desvanece antes de que el pliegue llegue al lomo: si no, el título
      // de una hoja se mezcla con el de la otra.
      const edge = Math.max(0, ...flat.map((p) => p.x))
      const gone = Math.min(width * 0.55, 240)
      const full = Math.min(width * 0.85, 460)
      const ink = Math.max(0, Math.min(1, (edge - gone) / (full - gone)))
      sheet.style.setProperty('--ink-opacity', String(ink))
      // El titular desaparece antes de que el pliegue lo toque.
      const start = Math.min(headlineEnd, width - 40)
      const title = Math.max(0, Math.min(1, (edge - start) / Math.max(1, Math.min(160, width - start))))
      sheet.style.setProperty('--title-opacity', String(title))

      part('cast').setAttribute('points', toPoints(revealed))
      part('flap').setAttribute('points', toPoints(flap))
      for (const [name, offset] of [['soft', 16], ['near', 7]] as const) {
        const shadow = part(name)
        shadow.setAttribute('points', toPoints(flap))
        shadow.setAttribute('transform', `translate(${-normal.x * offset} ${-normal.y * offset})`)
      }

      const aim = (name: string, length: number, sign: 1 | -1) => {
        const gradient = part(name)
        gradient.setAttribute('x1', String(mid.x))
        gradient.setAttribute('y1', String(mid.y))
        gradient.setAttribute('x2', String(mid.x + sign * normal.x * length))
        gradient.setAttribute('y2', String(mid.y + sign * normal.y * length))
      }
      aim('cast-gradient', Math.max(1, Math.min(distance / 2, 140)), 1)
      aim('flap-gradient', Math.max(1, distance / 2), -1)

      // El reverso se desvanece al final para que no desaparezca de golpe. Si la hoja ocupa
      // todo el ancho, sale solo de la pantalla: sin transparencia, el giro es más liviano.
      const turned = (width - point.x) / (2 * width)
      const fade = sheet.offsetLeft > 0 ? Math.max(0, Math.min(1, (1 - turned) * 4)) : 1
      part<SVGGElement>('back').style.opacity = String(fade)
    }

    paint(corner.get())
    const unsubscribe = corner.on('change', paint)
    return () => {
      unsubscribe()
      sheet.style.clipPath = ''
      sheet.style.removeProperty('--ink-opacity')
      sheet.style.removeProperty('--title-opacity')
    }
  }, [stage, corner, sheetSelector])

  return (
    <svg ref={svg} className="fold" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}cast`} data-part="cast-gradient" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}flap`} data-part="flap-gradient" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9c9c9c" />
          <stop offset="0.12" stopColor="#d9d9d9" />
          <stop offset="0.3" stopColor="#f6f6f6" />
          <stop offset="1" stopColor="#d6d6d6" />
        </linearGradient>
      </defs>
      <polygon data-part="cast" fill={`url(#${id}cast)`} />
      <g data-part="back">
        <polygon data-part="soft" fill="#000" fillOpacity="0.07" />
        <polygon data-part="near" fill="#000" fillOpacity="0.12" />
        <polygon data-part="flap" fill={`url(#${id}flap)`} />
      </g>
    </svg>
  )
}
