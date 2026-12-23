import { useEffect, useRef, useState } from 'react'
import { circlePath } from './circlePath'

/** Óvalo de lápiz que rodea el enlace que lo contiene cuando se lo señala. */
export function PencilCircle() {
  const svg = useRef<SVGSVGElement>(null)
  const [path, setPath] = useState('')

  useEffect(() => {
    if (!svg.current || !('ResizeObserver' in window)) return
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setPath(circlePath(contentRect.width, contentRect.height))
    })
    observer.observe(svg.current)
    return () => observer.disconnect()
  }, [])

  return (
    <svg ref={svg} className="pencil-circle" aria-hidden="true">
      {path && <path d={path} pathLength={1} />}
    </svg>
  )
}
