import { useMotionValue } from 'motion/react'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { cornerPath, type Grip } from './fold'
import { FoldOverlay } from './FoldOverlay'

/** Momentos del giro que usan dibujos distintos: el reverso entero y desvaneciéndose. */
const MOMENTS = [0.35, 0.85, 0.97]
/** Quietos este tiempo: si se animaran, la placa ocupada se saltearía cuadros. */
const HOLD = 1500

function StillFold({ turned }: { turned: number }) {
  const layer = useRef<HTMLDivElement>(null)
  const corner = useMotionValue<Grip>({ x: 0, y: 0 })

  useLayoutEffect(() => {
    const { offsetWidth, offsetHeight } = layer.current!.querySelector<HTMLElement>('.warm-up__sheet')!
    corner.set(cornerPath(turned, offsetWidth, offsetHeight))
  }, [corner, turned])

  return (
    <>
      {/* Antes que FoldOverlay y no alrededor: al montarse, ya necesita la referencia. */}
      <div ref={layer}>
        <div className="warm-up__sheet">
          <p>El Cronista</p>
        </div>
      </div>
      <FoldOverlay stage={layer} corner={corner} sheetSelector=".warm-up__sheet" />
    </>
  )
}

/**
 * La primera vez que se dobla una hoja, la placa gráfica tarda entre 150 y 300 ms en
 * preparar ese dibujo y la animación se traba. Esto lo dibuja antes, casi invisible, con
 * la página en reposo y con el mismo componente que el giro.
 */
export function WarmUpFold({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, HOLD)
    return () => window.clearTimeout(timer)
  }, [onDone])

  return (
    <div className="warm-up" aria-hidden="true">
      {MOMENTS.map((turned) => (
        <StillFold key={turned} turned={turned} />
      ))}
    </div>
  )
}
