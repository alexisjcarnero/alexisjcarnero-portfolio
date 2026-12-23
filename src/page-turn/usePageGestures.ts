import { useEffect, useRef, type PointerEvent } from 'react'

const MIN_DISTANCE = 60
const DOMINANCE = 1.5
const EDGE = 24

export function isEditable(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.closest('input, textarea, select, [contenteditable]') !== null)
  )
}

/** Flechas del teclado y swipe táctil. `turn(1)` avanza y `turn(-1)` retrocede. */
export function usePageGestures(turn: (step: 1 | -1) => void) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
      if (!step || event.defaultPrevented || isEditable(event.target)) return
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      turn(step)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [turn])

  return {
    onPointerDown(event: PointerEvent) {
      const { clientX: x, clientY: y, pointerId: id } = event
      const valid =
        event.pointerType === 'touch' &&
        event.isPrimary &&
        x >= EDGE &&
        x <= window.innerWidth - EDGE &&
        !isEditable(event.target) &&
        (window.visualViewport?.scale ?? 1) <= 1
      // Un segundo dedo (pellizco) también anula el gesto.
      start.current = valid ? { x, y, id } : null
    },
    onPointerUp(event: PointerEvent) {
      const origin = start.current
      start.current = null
      if (!origin || origin.id !== event.pointerId) return
      const dx = event.clientX - origin.x
      const dy = event.clientY - origin.y
      if (Math.abs(dx) <= MIN_DISTANCE || Math.abs(dx) < DOMINANCE * Math.abs(dy)) return
      turn(dx < 0 ? 1 : -1)
    },
    onPointerCancel() {
      start.current = null
    },
  }
}
