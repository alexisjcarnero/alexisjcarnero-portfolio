/** Lluvia tenue sobre toda la pantalla; no intercepta el puntero. */
export function Rain() {
  return (
    <div className="rain-layer" aria-hidden="true">
      <div className="rain" />
    </div>
  )
}
