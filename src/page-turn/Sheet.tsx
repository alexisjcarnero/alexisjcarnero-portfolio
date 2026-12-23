import type { MotionValue } from 'motion/react'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import type { PageKey } from '../content/types'
import { scrollPositions, scrollSheetTo } from './scroll'
import type { Direction } from './turnReducer'

export type SheetRole = 'idle' | 'outgoing' | 'incoming'

interface SheetProps {
  page: PageKey
  label: string
  role: SheetRole
  direction: Direction
  reducedMotion: boolean
  progress: MotionValue<number>
  /** Solo la hoja de la ruta actual recibe el ancla. */
  hash?: string
  locationKey?: string
  /** Se llegó con Atrás o Adelante: se recupera la posición en vez de ir al ancla. */
  restoreScroll: boolean
  children: ReactNode
}

export function Sheet(props: SheetProps) {
  const { page, label, role, direction, reducedMotion, progress, hash, locationKey, restoreScroll } = props
  const sheet = useRef<HTMLDivElement>(null)
  const front = useRef<HTMLDivElement>(null)

  const turning = role !== 'idle'
  // Al avanzar se dobla la saliente; al retroceder, la entrante. El fundido usa la entrante.
  const onTop =
    turning && role === (reducedMotion || direction === 'backward' ? 'incoming' : 'outgoing')
  const fading = reducedMotion && onTop

  useLayoutEffect(() => {
    const element = sheet.current
    if (!element || !fading) return
    const paint = (value: number) => {
      element.style.opacity = String(value)
    }
    paint(progress.get())
    const unsubscribe = progress.on('change', paint)
    return () => {
      unsubscribe()
      element.style.opacity = ''
    }
  }, [fading, progress])

  useLayoutEffect(() => {
    const container = front.current
    if (!container || !locationKey) return
    const save = () => {
      scrollPositions.set(locationKey, container.scrollTop)
    }
    const saved = restoreScroll ? scrollPositions.get(locationKey) : undefined
    if (saved !== undefined) {
      container.scrollTop = saved
      return save
    }
    if (!hash) return save
    const scroll = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target && container.contains(target)) scrollSheetTo(container, target)
    }
    scroll()
    // Las tipografías pueden mover el ancla si todavía se están cargando.
    if (document.fonts && document.fonts.status !== 'loaded') void document.fonts.ready.then(scroll)
    return save
  }, [hash, locationKey, restoreScroll])

  return (
    <div
      ref={sheet}
      className={`sheet${onTop ? ' sheet--top' : ''}`}
      data-page={page}
      data-role={role}
      inert={role === 'outgoing'}
    >
      <div ref={front} className="sheet__front" tabIndex={0} role="region" aria-label={label}>
        {props.children}
      </div>
    </div>
  )
}
