import { Skyline } from './Skyline'

/** Ciudad en los márgenes. Solo se ven cuando la hoja no ocupa todo el ancho. */
export function NoirBackground() {
  return (
    <div className="noir-background" aria-hidden="true">
      <div className="noir-side noir-side--left">
        <Skyline align="xMax" />
      </div>
      <div className="noir-side noir-side--right">
        <Skyline align="xMin" />
      </div>
    </div>
  )
}
