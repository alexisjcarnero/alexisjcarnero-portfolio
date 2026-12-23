import { animate, useMotionValue, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import { matchPath, useLocation, useNavigate, useNavigationType } from 'react-router'
import { NoirBackground } from '../components/noir/NoirBackground'
import { Rain } from '../components/noir/Rain'
import { Masthead } from '../components/newspaper/Masthead'
import { PageCorner } from '../components/newspaper/PageCorner'
import { MusicButton } from '../components/music/MusicButton'
import { getContent } from '../content'
import { NEWSPAPER_NAME, SITE_TITLE } from '../content/site'
import type { PageKey } from '../content/types'
import NotFound from '../pages/NotFound'
import { preloadPhotos } from '../photos'
import { routes } from '../routes'
import { clampCorner, cornerPath, type Grip } from './fold'
import { FoldOverlay } from './FoldOverlay'
import { scrollSheetTo } from './scroll'
import { Sheet, type SheetRole } from './Sheet'
import { initTurn, turnReducer } from './turnReducer'
import { useCornerDrag, type Drag } from './useCornerDrag'
import { isEditable, usePageGestures } from './usePageGestures'
import { WarmUpFold } from './WarmUpFold'

const TURN = { duration: 0.9, ease: [0.45, 0.05, 0.25, 1] as const }
const RELEASE = { duration: 0.45, ease: 'easeOut' as const }
const FADE = { duration: 0.15, ease: 'linear' as const }

function pageFor(pathname: string): PageKey {
  return routes.find((route) => matchPath(route.path, pathname))?.id ?? 'notFound'
}

export function PageTurner() {
  const { ui, titles } = getContent()
  const location = useLocation()
  const navigate = useNavigate()
  const navigationType = useNavigationType()
  const reducedMotion = useReducedMotion() ?? false
  const progress = useMotionValue(0)
  const corner = useMotionValue<Grip>({ x: 0, y: 0 })
  const release = useRef<{ stop: () => void } | null>(null)
  const stage = useRef<HTMLDivElement>(null)

  const current = pageFor(location.pathname)
  const [state, dispatch] = useReducer(turnReducer, current, initTurn)
  const { sheets, direction, status, dragged } = state
  const target = sheets[sheets.length - 1]
  const titleOf = (page: PageKey) => (page === 'notFound' ? ui.notFoundTitle : titles[page])

  useLayoutEffect(() => {
    dispatch({ type: 'navigate', to: current })
  }, [current])

  const sheetSize = useCallback(() => {
    const sheet = stage.current?.querySelector<HTMLElement>('.sheet')
    return { width: sheet?.offsetWidth ?? 0, height: sheet?.offsetHeight ?? 0 }
  }, [])

  // Giro automático: clic, teclado, swipe o enlaces.
  useLayoutEffect(() => {
    if (status !== 'turning' || dragged) return
    const { width, height } = sheetSize()
    const paint = (value: number) => {
      progress.set(value)
      corner.set(cornerPath(direction === 'forward' ? value : 1 - value, width, height))
    }
    paint(0)
    const animation = animate(0, 1, {
      ...(reducedMotion ? FADE : TURN),
      onUpdate: paint,
      onComplete: () => dispatch({ type: 'done' }),
    })
    return () => animation.stop()
  }, [status, dragged, direction, progress, corner, reducedMotion, sheetSize])

  useLayoutEffect(() => {
    if (status !== 'idle') return
    release.current?.stop()
  }, [status])

  const activeFront = useCallback(
    () =>
      stage.current?.querySelector<HTMLElement>('.sheet:not([data-role="outgoing"]) .sheet__front'),
    [],
  )

  // Al terminar el giro: título y foco. En la carga inicial no se mueve el foco.
  const shown = useRef<PageKey>(current)
  const title = titleOf(target)
  useEffect(() => {
    if (status !== 'idle') return
    // La portada lleva el nombre y el oficio: es lo que muestran los buscadores.
    document.title = target === 'home' ? SITE_TITLE : `${title} · ${NEWSPAPER_NAME}`
    if (shown.current === target) return
    shown.current = target
    const front = activeFront()
    // No se le quita el foco a un campo que ya se tocó durante el giro.
    if (!front || (front.contains(document.activeElement) && isEditable(document.activeElement))) return
    front.querySelector('h1')?.focus({ preventScroll: true })
  }, [status, target, title, activeFront])

  const index = routes.findIndex((route) => route.id === current)
  const previous = index > 0 ? routes[index - 1] : undefined
  const next = index >= 0 ? routes[index + 1] : undefined

  const gestures = usePageGestures(
    useCallback(
      (step) => {
        const route = step === 1 ? next : previous
        if (status === 'idle' && route) void navigate(route.path)
      },
      [status, next, previous, navigate],
    ),
  )

  // Altura del borde que se tomó: la esquina inferior o el punto del costado.
  const gripHeight = ({ side, startY }: Drag) => {
    const { height } = sheetSize()
    const top = stage.current?.getBoundingClientRect().top ?? 0
    return side ? Math.max(0, Math.min(height, startY - top)) : height
  }

  // Posición del punto tomado según lo arrastrado. Al retroceder, la hoja vuelve desde el
  // otro lado del lomo y avanza el doble para cruzar la pantalla con medio recorrido.
  const dragCorner = (drag: Drag): Grip => {
    const { step, side, dx, dy } = drag
    const { width, height } = sheetSize()
    const from = gripHeight(drag)
    const point =
      step === 1
        ? { x: width + dx, y: from + dy }
        : { x: -width + 2 * dx, y: from + 2 * (side ? dy : Math.min(0, dy)) }
    return { ...clampCorner(point, width, height, from), from }
  }

  const finishDrag = (drag: Drag, cancelled: boolean) => {
    const route = drag.step === 1 ? next : previous
    if (!route) return
    const { width } = sheetSize()
    const start = corner.get()
    const from = gripHeight(drag)
    // Se completa con casi un tercio del ancho arrastrado o con un envión.
    const distance = -drag.step * drag.dx
    const speed = -drag.step * drag.velocity
    const commit = !cancelled && speed > -0.4 && (speed > 0.4 || distance > width * 0.3)
    // Avanzar completado, o retroceder cancelado, deja la hoja dada vuelta.
    const to = { x: (drag.step === 1) === commit ? -width : width, y: from }

    if (commit) {
      dispatch({ type: 'commit' })
      void navigate(route.path)
    }
    release.current = animate(0, 1, {
      ...RELEASE,
      onUpdate: (t) =>
        corner.set({
          x: start.x + (to.x - start.x) * t,
          y: start.y + (to.y - start.y) * t,
          from,
        }),
      onComplete: () => dispatch({ type: commit ? 'done' : 'cancel' }),
    })
  }

  const cornerDrag = useCornerDrag({
    canDrag: () => status === 'idle' && !reducedMotion,
    onStart: (drag) => {
      const route = drag.step === 1 ? next : previous
      if (!route) return
      const { width } = sheetSize()
      const from = gripHeight(drag)
      corner.set({ x: drag.step === 1 ? width : -width, y: from, from })
      dispatch({ type: 'grab', to: route.id })
    },
    onMove: (drag) => corner.set(dragCorner(drag)),
    onEnd: finishDrag,
  })

  useEffect(() => {
    const measure = () => {
      const front = activeFront()
      if (front) {
        stage.current?.style.setProperty('--scrollbar', `${front.offsetWidth - front.clientWidth}px`)
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [status, target, activeFront])

  // Con la primera página ya cargada se preparan las tipografías que no usa, el doblez y las
  // fotos de las demás páginas, primero las cercanas.
  const [warmingUp, setWarmingUp] = useState(false)
  const endWarmUp = useCallback(() => setWarmingUp(false), [])
  const first = useRef(index)
  useEffect(() => {
    let timer: number | undefined
    const start = () => {
      const distance = (route: (typeof routes)[number]) =>
        Math.abs(routes.indexOf(route) - Math.max(0, first.current))
      const pages = [...routes].sort((a, b) => distance(a) - distance(b)).map((route) => route.id)
      timer = window.setTimeout(() => {
        const fonts = [...(document.fonts ?? [])].map((face) => face.load())
        void Promise.allSettled(fonts).then(() => {
          setWarmingUp(true)
          return preloadPhotos(pages)
        })
      }, 300)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      window.clearTimeout(timer)
    }
  }, [])

  // En escritorio también se puede pasar la hoja desde todo el costado.
  const sideZone = (step: 1 | -1) => {
    const route = step === 1 ? next : previous
    if (!route) return null
    const { onClick, ...drag } = cornerDrag(step, true)
    return (
      <div
        {...drag}
        className={`side side--${step === 1 ? 'next' : 'previous'}`}
        aria-hidden="true"
        onClick={(event) => {
          onClick(event)
          if (!event.defaultPrevented && status === 'idle') void navigate(route.path)
        }}
      />
    )
  }

  const skipToContent = () => {
    const front = activeFront()
    const main = front?.querySelector('main')
    if (!front || !main) return
    main.focus({ preventScroll: true })
    scrollSheetTo(front, main)
  }

  return (
    <>
      <button type="button" className="skip-link" onClick={skipToContent}>
        {ui.skipToContent}
      </button>

      <div
        ref={stage}
        className="stage"
        {...gestures}
        // Los enlaces propios se ignoran mientras la hoja gira.
        onClickCapture={(event) => {
          if (status !== 'idle' && (event.target as Element).closest('a')) event.preventDefault()
        }}
        // La rueda sobre los márgenes desplaza la hoja activa.
        onWheel={(event) => {
          const front = activeFront()
          if (!front || event.ctrlKey || front.contains(event.target as Node)) return
          const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? front.clientHeight : 1
          front.scrollTop += event.deltaY * unit
        }}
      >
        <NoirBackground />
        <Rain />

        {sheets.map((page) => {
          const role: SheetRole =
            status === 'idle' ? 'idle' : page === target ? 'incoming' : 'outgoing'
          const Page = routes.find((route) => route.id === page)?.component ?? NotFound
          const isCurrent = page === current
          return (
            <Sheet
              key={page}
              page={page}
              label={titleOf(page)}
              role={role}
              direction={direction}
              reducedMotion={reducedMotion}
              progress={progress}
              hash={isCurrent ? location.hash : undefined}
              locationKey={isCurrent ? location.key : undefined}
              restoreScroll={navigationType === 'POP'}
            >
              <div className="paper">
                <Masthead page={page} />
                <main tabIndex={-1} className="pt-6 pb-20">
                  <Page />
                </main>
                <footer className="border-t border-rule pt-1 text-center text-[0.625rem] leading-snug italic">
                  {ui.rightsNotice}
                </footer>
              </div>
            </Sheet>
          )
        })}

        {status !== 'idle' && !reducedMotion && (
          <FoldOverlay stage={stage} corner={corner} />
        )}

        {sideZone(-1)}
        {sideZone(1)}

        <nav className="corners" aria-label={ui.pagesLabel} data-turning={status !== 'idle' || undefined}>
          {previous && <PageCorner side="previous" to={previous.path} {...cornerDrag(-1)} />}
          {next && <PageCorner side="next" to={next.path} {...cornerDrag(1)} />}
        </nav>
      </div>

      {/* Con movimiento reducido no hay doblez que preparar. */}
      {warmingUp && status === 'idle' && !reducedMotion && <WarmUpFold onDone={endWarmUp} />}

      {/* Fuera del escenario: no gira con la hoja ni inicia gestos. */}
      <MusicButton />
    </>
  )
}
