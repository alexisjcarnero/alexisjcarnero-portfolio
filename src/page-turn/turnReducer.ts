import type { PageKey, SectionId } from '../content/types'

export const PAGE_ORDER: readonly SectionId[] = [
  'home',
  'about',
  'career',
  'skills',
  'contact',
]

export type Direction = 'forward' | 'backward'

export interface TurnState {
  /** En reposo: [actual]. Durante un giro: [saliente, entrante]. */
  sheets: PageKey[]
  direction: Direction
  status: 'idle' | 'turning' | 'dragging'
  /** La esquina arrastrada termina su recorrido desde donde se soltó. */
  dragged: boolean
}

export type TurnAction =
  | { type: 'navigate'; to: PageKey }
  | { type: 'grab'; to: PageKey }
  | { type: 'commit' }
  | { type: 'cancel' }
  | { type: 'done' }

/** Una ruta inexistente va después de la última, así llegar a ella es avanzar. */
function pageOrder(key: PageKey): number {
  return key === 'notFound' ? PAGE_ORDER.length : PAGE_ORDER.indexOf(key)
}

export function initTurn(page: PageKey): TurnState {
  return { sheets: [page], direction: 'forward', status: 'idle', dragged: false }
}

function directionTo(from: PageKey, to: PageKey): Direction {
  return pageOrder(to) > pageOrder(from) ? 'forward' : 'backward'
}

export function turnReducer(state: TurnState, action: TurnAction): TurnState {
  const { sheets, status } = state
  const target = sheets[sheets.length - 1]

  switch (action.type) {
    case 'done':
      return status === 'turning' ? { ...state, sheets: [target], status: 'idle' } : state
    case 'grab':
      if (status !== 'idle' || action.to === target) return state
      return {
        sheets: [target, action.to],
        direction: directionTo(target, action.to),
        status: 'dragging',
        dragged: true,
      }
    case 'commit':
      return status === 'dragging' ? { ...state, status: 'turning' } : state
    case 'cancel':
      return status === 'dragging' ? { ...state, sheets: [sheets[0]], status: 'idle' } : state
    case 'navigate':
      if (action.to === target) return state
      // Atrás o Adelante del navegador durante un giro: se muestra la nueva ruta ya.
      if (status !== 'idle') return { ...state, sheets: [action.to], status: 'idle' }
      return {
        sheets: [target, action.to],
        direction: directionTo(target, action.to),
        status: 'turning',
        dragged: false,
      }
  }
}
