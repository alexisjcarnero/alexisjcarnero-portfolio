import { describe, expect, it } from 'vitest'
import { routes } from '../routes'
import { initTurn, PAGE_ORDER, turnReducer } from './turnReducer'

const go = (to: Parameters<typeof initTurn>[0]) => ({ type: 'navigate' as const, to })
const done = { type: 'done' as const }

describe('turnReducer', () => {
  it('usa el mismo orden que las rutas', () => {
    expect(PAGE_ORDER).toEqual(routes.map((route) => route.id))
  })

  it('avanza y termina en la entrante', () => {
    const turning = turnReducer(initTurn('home'), go('about'))
    expect(turning).toMatchObject({ sheets: ['home', 'about'], direction: 'forward' })
    expect(turnReducer(turning, done)).toMatchObject({ sheets: ['about'], status: 'idle' })
  })

  it('retrocede', () => {
    expect(turnReducer(initTurn('skills'), go('career'))).toMatchObject({
      sheets: ['skills', 'career'],
      direction: 'backward',
    })
  })

  it('salta varias secciones con un solo giro', () => {
    expect(turnReducer(initTurn('home'), go('contact'))).toMatchObject({
      sheets: ['home', 'contact'],
      direction: 'forward',
    })
  })

  it('trata una ruta inexistente como un avance', () => {
    expect(turnReducer(initTurn('contact'), go('notFound')).direction).toBe('forward')
    expect(turnReducer(initTurn('notFound'), go('home')).direction).toBe('backward')
  })

  it('al interrumpir un giro muestra la nueva ruta sin animar', () => {
    const turning = turnReducer(initTurn('home'), go('about'))
    for (const to of ['home', 'skills'] as const) {
      expect(turnReducer(turning, go(to))).toMatchObject({ sheets: [to], status: 'idle' })
    }
  })

  it('al arrastrar una esquina puede completar o cancelar', () => {
    const dragging = turnReducer(initTurn('about'), { type: 'grab', to: 'career' })
    expect(dragging).toMatchObject({ sheets: ['about', 'career'], status: 'dragging' })
    expect(turnReducer(dragging, { type: 'cancel' })).toMatchObject({ sheets: ['about'], status: 'idle' })
    const released = turnReducer(dragging, { type: 'commit' })
    expect(released).toMatchObject({ status: 'turning', dragged: true })
    expect(turnReducer(released, go('career'))).toBe(released)
    expect(turnReducer(released, done)).toMatchObject({ sheets: ['career'], status: 'idle' })
  })

  it('ignora la misma ruta y un final sin giro', () => {
    const idle = initTurn('home')
    expect(turnReducer(idle, go('home'))).toBe(idle)
    expect(turnReducer(idle, done)).toBe(idle)
    const turning = turnReducer(idle, go('about'))
    expect(turnReducer(turning, go('about'))).toBe(turning)
  })
})
