import { useRef, type MouseEvent, type PointerEvent } from 'react'

export interface Drag {
  step: 1 | -1
  /** Se tomó desde un costado, a la altura `startY` de la ventana, y no desde la esquina. */
  side: boolean
  startY: number
  /** Desplazamiento desde donde se tomó, en px. */
  dx: number
  dy: number
  /** Velocidad horizontal al soltar, en px/ms. */
  velocity: number
}

interface Handlers {
  canDrag: () => boolean
  onStart: (drag: Drag) => void
  onMove: (drag: Drag) => void
  onEnd: (drag: Drag, cancelled: boolean) => void
}

/** Distingue un clic en la esquina de un arrastre para pasar la página. */
export function useCornerDrag({ canDrag, onStart, onMove, onEnd }: Handlers) {
  const state = useRef<{
    id: number
    x: number
    y: number
    lastX: number
    lastTime: number
    velocity: number
    active: boolean
  } | null>(null)
  const dragged = useRef(false)

  return (step: 1 | -1, side = false) => {
    const finish = (event: PointerEvent, cancelled: boolean) => {
      const drag = state.current
      if (!drag || drag.id !== event.pointerId) return
      state.current = null
      event.stopPropagation()
      if (!drag.active) return
      // Si el dedo se quedó quieto antes de soltar, no hay envión.
      const velocity = event.timeStamp - drag.lastTime > 100 ? 0 : drag.velocity
      const dx = event.clientX - drag.x
      const dy = event.clientY - drag.y
      onEnd({ step, side, startY: drag.y, dx, dy, velocity }, cancelled)
    }

    return {
      draggable: false,
      onPointerDown(event: PointerEvent) {
        event.stopPropagation()
        dragged.current = false
        if (!event.isPrimary || event.button !== 0 || !canDrag()) return
        const { clientX: x, clientY: y, timeStamp, pointerId: id } = event
        state.current = { id, x, y, lastX: x, lastTime: timeStamp, velocity: 0, active: false }
        event.currentTarget.setPointerCapture(id)
      },
      onPointerMove(event: PointerEvent) {
        const drag = state.current
        if (!drag || drag.id !== event.pointerId) return
        const dx = event.clientX - drag.x
        const dy = event.clientY - drag.y
        if (!drag.active) {
          if (Math.hypot(dx, dy) < 6) return
          drag.active = true
          dragged.current = true
          onStart({ step, side, startY: drag.y, dx: 0, dy: 0, velocity: 0 })
        }
        const elapsed = event.timeStamp - drag.lastTime
        if (elapsed > 0) drag.velocity = (event.clientX - drag.lastX) / elapsed
        drag.lastX = event.clientX
        drag.lastTime = event.timeStamp
        onMove({ step, side, startY: drag.y, dx, dy, velocity: drag.velocity })
      },
      onPointerUp: (event: PointerEvent) => finish(event, false),
      onPointerCancel: (event: PointerEvent) => finish(event, true),
      // El clic que sigue a un arrastre no debe navegar otra vez.
      onClick(event: MouseEvent) {
        if (dragged.current) event.preventDefault()
        dragged.current = false
      },
    }
  }
}
